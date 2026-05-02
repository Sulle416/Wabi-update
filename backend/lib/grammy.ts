import { Bot, Context, GrammyError, HttpError } from "grammy";
import { prisma } from "./prisma";

// --- Configuration & Validation ---
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

console.log("TELEGRAM_BOT_TOKEN >> ", TELEGRAM_BOT_TOKEN);

if (!TELEGRAM_BOT_TOKEN) {
  throw new Error(
    "Critical Error: TELEGRAM_BOT_TOKEN environment variable is missing.",
  );
}

// Custom Context type for future-proofing (e.g., adding session or custom props)
type MyContext = Context;

// --- Bot Initialization ---
declare const globalThis: {
  bot: Bot<MyContext>;
} & typeof global;

// Use singleton pattern for hot-reloading support in development
export const bot = globalThis.bot ?? new Bot<MyContext>(TELEGRAM_BOT_TOKEN);

if (process.env.NODE_ENV !== "production") {
  globalThis.bot = bot;
}

// --- Global Error Handling ---
bot.catch((err) => {
  const ctx = err.ctx;
  console.error(
    `[Grammy] Error while handling update ${ctx.update.update_id}:`,
  );
  const e = err.error;

  if (e instanceof GrammyError) {
    console.error("Error in request:", e.description);
  } else if (e instanceof HttpError) {
    console.error("Could not contact Telegram:", e);
  } else {
    console.error("Unknown error:", e);
  }
});

// --- Bot Command List Registration ---
// This sets the commands that appear in the Telegram menu.
bot.api
  .setMyCommands([
    { command: "start", description: "Start and link account" },
    { command: "help", description: "Show help information" },
  ])
  .catch((err) => {
    console.error("[Grammy] Failed to set bot commands:", err);
  });

// --- Handlers ---

/**
 * Command: /help
 * Displays help information about how to use the bot.
 */
bot.command("help", async (ctx) => {
  await ctx.reply(
    "🆘 *Wabi Bot Help*\n\n" +
      "Here are the available commands:\n" +
      "/start - Start the bot and link your account\n" +
      "/help - Show this help message\n\n" +
      "If you haven't linked your account yet, use /start and share your phone number.",
    { parse_mode: "Markdown" },
  );
});

/**
 * Command: /start
 * Initializes user interaction and handles account linking.
 */
bot.command("start", async (ctx) => {
  const chatId = ctx.chat.id;

  try {
    const user = await prisma.user.findFirst({
      where: { chatId },
      select: { id: true, name: true },
    });

    if (user) {
      return await ctx.reply(`Welcome back to Wabi, ${user.name || "friend"}!`);
    }

    await ctx.reply(
      "Welcome to Wabi! To get started, please share your phone number using the button below to link your Telegram account.",
      {
        reply_markup: {
          keyboard: [
            [{ text: "📲 Share Phone Number", request_contact: true }],
          ],
          resize_keyboard: true,
          one_time_keyboard: true,
        },
      },
    );
  } catch (error) {
    console.error(`[StartCommand] Failed for chatId ${chatId}:`, error);
    await ctx.reply(
      "Sorry, I encountered an error while identifying your account. Please try again later.",
    );
  }
});

/**
 * Handler: Shared Contact
 * Process phone number registration/linking.
 */
bot.on("message:contact", async (ctx) => {
  const chatId = ctx.chat.id;
  const contact = ctx.message.contact;
  const phoneNumber = contact.phone_number.replace("+", ""); // Normalize for common storage

  try {
    // Attempt to link the chat ID to an existing user with this phone number
    const user = await prisma.user.update({
      where: { phoneNumber },
      data: { chatId },
      select: { id: true, name: true },
    });

    if (user) {
      await ctx.reply(
        `Great news, ${user.name || "friend"}! Your account is now successfully linked to Wabi.`,
        {
          reply_markup: { remove_keyboard: true },
        },
      );
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    // Prisma P2025: Record to update not found
    if (error.code === "P2025") {
      console.warn(
        `[ContactHandler] Phone number ${phoneNumber} not found in DB.`,
      );
      await ctx.reply(
        "I couldn't find a Wabi account associated with this phone number. Please make sure you've registered on the Wabi platform first.",
      );
    } else {
      console.error(`[ContactHandler] error for chatId ${chatId}:`, error);
      await ctx.reply(
        "An unexpected error occurred while linking your account. Please try again or contact support.",
      );
    }
  }
});
