import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { sendWithBot } from "../lib/telegram-bot";
async function refreshZoomToken(refreshToken) {
    const clientId = process.env.ZOOM_CLIENT_ID;
    const clientSecret = process.env.ZOOM_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
        throw new Error("Zoom credentials not configured");
    }
    const response = await fetch("https://zoom.us/oauth/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
        },
        body: new URLSearchParams({
            grant_type: "refresh_token",
            refresh_token: refreshToken,
        }),
    });
    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Failed to refresh Zoom token: ${error}`);
    }
    return await response.json();
}
export async function createZoomMeeting(req, res) {
    try {
        const { roomId } = req.body;
        if (!roomId) {
            return res
                .status(400)
                .json({ success: false, message: "Room ID is required" });
        }
        const session = await auth.api.getSession({
            headers: new Headers(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const account = await prisma.account.findFirst({
            where: {
                userId: session.user.id,
                providerId: "zoom",
            },
        });
        if (!account || !account.accessToken) {
            return res.status(400).json({
                success: false,
                message: "Zoom account not linked. Please sign in with Zoom first.",
            });
        }
        let accessToken = account.accessToken;
        // Check if token is expired (with 1 minute buffer)
        if (account.accessTokenExpiresAt &&
            account.accessTokenExpiresAt.getTime() < Date.now() + 60000) {
            if (!account.refreshToken) {
                return res.status(400).json({
                    success: false,
                    message: "Zoom session expired and no refresh token available. Please sign in again.",
                });
            }
            try {
                const newTokens = await refreshZoomToken(account.refreshToken);
                accessToken = newTokens.access_token;
                await prisma.account.update({
                    where: { id: account.id },
                    data: {
                        accessToken: newTokens.access_token,
                        refreshToken: newTokens.refresh_token,
                        accessTokenExpiresAt: new Date(Date.now() + newTokens.expires_in * 1000),
                    },
                });
            }
            catch (error) {
                console.error("Refresh token failed:", error);
                return res.status(400).json({
                    success: false,
                    message: "Failed to refresh Zoom session. Please sign in again.",
                });
            }
        }
        // Create Zoom Meeting
        const zoomResponse = await fetch("https://api.zoom.us/v2/users/me/meetings", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
                topic: `Meeting for Room ${roomId}`,
                type: 1, // Instant meeting
                settings: {
                    host_video: true,
                    participant_video: true,
                    join_before_host: true,
                    mute_upon_entry: true,
                    watermark: true,
                    use_pmi: false,
                    approval_type: 2, // No registration required
                    audio: "both",
                    auto_recording: "none",
                },
            }),
        });
        if (!zoomResponse.ok) {
            const error = await zoomResponse.text();
            console.error("Zoom meeting creation failed:", error);
            return res.status(500).json({
                success: false,
                message: "Failed to create Zoom meeting",
            });
        }
        const meetingData = await zoomResponse.json();
        const joinUrl = meetingData.join_url;
        // create zoom link and delete previous link
        await prisma.link.deleteMany({ where: { roomId } });
        const newLink = await prisma.link.create({
            data: { roomId, url: joinUrl },
        });
        // send link via telegram bot
        sendWithBot(joinUrl, roomId);
        res.json({ success: true, data: { zoomLink: joinUrl, linkCreatedAt: newLink.createdAt } });
    }
    catch (error) {
        console.error("Create Zoom meeting error:", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
