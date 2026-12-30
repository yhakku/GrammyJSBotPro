import 'dotenv/config';
import { Bot, GrammyError, HttpError } from 'grammy';
import mongoose from 'mongoose';

const BOT_API_KEY = process.env.BOT_TOKEN;
if (!BOT_API_KEY) {
  throw new Error('BOT_API_KEY is not defined');
}

const bot = new Bot(BOT_API_KEY);

bot.command('start', (ctx) => {
  ctx.reply('Hello');
});

bot.on('message:text', (ctx) => {
  ctx.reply(ctx.message.text);
});

bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}:`);
  const e = err.error;
  if (e instanceof GrammyError) {
    console.error('Error in request:', e.description);
  } else if (e instanceof HttpError) {
    console.error('Could not contact Telegram:', e);
  } else {
    console.error('Unknown error:', e);
  }
});

async function startBot() {
  const MONGODB_URL = process.env.MONGODB_URL;
  if (!MONGODB_URL) {
    throw new Error('MONGODB_URL is not defined');
  }

  try {
    await mongoose.connect(MONGODB_URL);
    bot.start();
    console.log('MongoDB connected & bot started');
  } catch (error) {
    console.log('Error in startBor', error);
  }
}

startBot();
