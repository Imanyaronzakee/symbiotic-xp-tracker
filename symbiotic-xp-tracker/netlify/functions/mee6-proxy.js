export async function handler(event, context) {
  const { guildId } = event.queryStringParameters;

  if (!guildId) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing guildId" }),
    };
  }

  try {
    const response = await fetch(`https://mee6.xyz/api/plugins/levels/leaderboard/${guildId}`);
    const data = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch from Mee6 API", details: err.message }),
    };
  }
}