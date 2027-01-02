export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Faqat POST so'rovi mumkin"
    });
  }

  const allowedOrigin = process.env.APP_ORIGIN;
  const origin = req.headers.origin;

  if (allowedOrigin && origin !== allowedOrigin) {
    return res.status(403).json({
      error: "Ruxsat berilmagan manba"
    });
  }

  if (!process.env.RUNWAYML_API_SECRET) {
    return res.status(500).json({
      error: "Runway API kaliti sozlanmagan"
    });
  }

  try {
    const story = req.body?.story;

    if (
      typeof story !== "string" ||
      story.trim().length < 5 ||
      story.length > 700
    ) {
      return res.status(400).json({
        error: "Hikoya 5-700 belgi bo'lishi kerak"
      });
    }

    const response = await fetch(
      "https://api.dev.runwayml.com/v1/text_to_video",
      {
        method: "POST",
        headers: {
          "Authorization":
            `Bearer ${process.env.RUNWAYML_API_SECRET}`,
          "Content-Type": "application/json",
          "X-Runway-Version": "2024-11-06"
        },
        body: JSON.stringify({
          model: "gen4.5",
          promptText:
            "Create a beautiful high quality 3D animated cartoon movie. Colorful cinematic lighting, expressive animated characters, smooth motion, consistent character design. No subtitles. Story: " +
            story,
          ratio: "1280:720",
          duration: 5
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error || "Video yaratishda xatolik"
      });
    }

    return res.status(200).json({
      success: true,
      taskId: data.id,
      estimatedCost: data.estimatedCost
    });

  } catch (error) {
    return res.status(500).json({
      error: "Server xatosi"
    });
  }
}