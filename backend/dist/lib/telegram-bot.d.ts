/**
 * Sends a Zoom meeting link to all students in a specific room via Telegram.
 *
 * @param link - The URL of the Zoom meeting.
 * @param roomId - The ID of the room whose students should receive the link.
 */
export declare function sendWithBot(link: string, roomId: string): Promise<void>;
