const { OpenClaw } = require("openclaw");

const agent = new OpenClaw();

agent.on("message", async (ctx) => {
  const message = ctx.body.message;
  if (!message || !message.text) return;

  const text = message.text.toLowerCase();

  if (text.includes("搜索") || text.includes("search") || text.includes("找")) {
    await ctx.reply("正在为您搜索假发产品，请稍候...");
  }

  if (text.includes("比价") || text.includes("对比") || text.includes("compare")) {
    await ctx.reply("正在对比各平台价格...");
  }

  if (text.includes("评价") || text.includes("review") || text.includes("评论")) {
    await ctx.reply("正在汇总评价分析...");
  }

  if (text.includes("监控") || text.includes("monitor") || text.includes("降价")) {
    await ctx.reply("正在设置价格监控...");
  }
});

agent.start().then(() => {
  console.log("WigSearch agent started");
});
