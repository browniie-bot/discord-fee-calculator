const Discord = require("discord.js");
const bot = new Discord.Client({
  intents: [
    Discord.GatewayIntentBits.Guilds,
    Discord.GatewayIntentBits.GuildMessages,
    Discord.GatewayIntentBits.MessageContent,
  ],
});

require("dotenv").config();

const fees = {
  Stockx: (n) => 0.095 * n,
  Paypal: (n) => 0.029 * n + 0.3,
  Ebay: (n) => 0.1 * n + fees.Paypal(n - 0.1 * n),
  Goat: (n) => 0.095 * n + fees.Paypal(n - 0.095 * n),
};

bot.on("messageCreate", (msg) => {
  if (msg.author.bot) return;
  if (!msg.content.startsWith("!fee")) return;
  const [, input] = msg.content.split(" ");
  const number = Number(input);
  const embed = new Discord.EmbedBuilder();

  if (isNaN(number))
    return msg.channel.send({
      embeds: [
        {
          color: 3447003,
          description: ":interrobang: Argument must be a number.",
        },
      ],
    });

  Object.keys(fees).forEach((fee) => {
    embed.addFields({
      name: `${fee} Payout`,
      value: `$${Number(number - fees[fee](number)).toFixed(2)}`,
    });
  });

  msg.channel.send({ embeds: [embed] });
});

bot.login(process.env.BOT_TOKEN);
