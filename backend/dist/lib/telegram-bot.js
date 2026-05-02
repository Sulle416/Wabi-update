import { bot } from "./grammy";
import { prisma } from "./prisma";
/**
 * Sends a Zoom meeting link to all students in a specific room via Telegram.
 *
 * @param link - The URL of the Zoom meeting.
 * @param roomId - The ID of the room whose students should receive the link.
 */
export async function sendWithBot(link, roomId) {
    try {
        const room = await prisma.room.findFirst({
            where: { id: roomId },
            select: {
                userOnRooms: {
                    // Note: Changed 'STUSENT' to 'STUDENT' - verify this matches your actual DB role naming.
                    where: { user: { role: { name: "STUDENT" } } },
                    select: { user: { select: { chatId: true, name: true } } },
                },
            },
        });
        if (!room || !room.userOnRooms.length) {
            console.warn(`[telegram-bot] No students found for room ${roomId} or room doesn't exist.`);
            return;
        }
        const students = room.userOnRooms
            .map((v) => v.user)
            .filter((u) => !!u.chatId);
        console.info(`[telegram-bot] Sending Zoom link to ${students.length} students in room ${roomId}...`);
        for (const student of students) {
            try {
                const text = `🕒 ${new Date().toLocaleString()}\n🚀 *New Zoom Meeting Link*\n\n${link}`;
                await bot.api.sendMessage(student.chatId, text, {
                    parse_mode: "Markdown"
                });
                console.info(`[telegram-bot] Message sent successfully to ${student.name} (ID: ${student.chatId})`);
            }
            catch (error) {
                console.error(`[telegram-bot] Failed to send message to ${student.name} (ChatID: ${student.chatId}):`, error);
            }
        }
    }
    catch (globalError) {
        console.error(`[telegram-bot] Fatal error in sendWithBot for room ${roomId}:`, globalError);
    }
}
