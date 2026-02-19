export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { imageUrl, packageType } = req.body;

    const response = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt: `Add professional Christmas lights to this house. ${packageType}. Make it realistic at night. Do not change the structure.`,
        image: imageUrl,
        size: "1024x1024"
      })
    });

    const data = await response.json();

    res.status(200).json({ image: data.data[0].url });

  } catch (error) {
    res.status(500).json({ error: "Image generation failed" });
  }
}
