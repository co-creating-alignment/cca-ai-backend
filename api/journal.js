export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { entry } = req.body;

  if (!entry) {
    return res.status(400).json({ error: "No journal entry provided" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: `You are a reflective journaling AI coach. Respond thoughtfully to the following journal entry:\n\n${entry}`,
      }),
    });

    const data = await response.json();

    res.status(200).json({
      reply: data.output[0].content[0].text,
    });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong." });
  }
}