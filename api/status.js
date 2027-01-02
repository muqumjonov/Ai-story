export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "GET so'rovi kerak"
    });
  }

  const allowedOrigin = process.env.APP_ORIGIN;
  const origin = req.headers.origin;

  if (allowedOrigin && origin !== allowedOrigin) {
    return res.status(403).json({
      error: "Ruxsat berilmagan"
    });
  }

  const taskId = req.query?.id;

  if (
    typeof taskId !== "string" ||
    !/^[a-zA-Z0-9-]+$/.test(taskId)
  ) {
    return res.status(400).json({
      error: "Task ID noto'g'ri"
    });
  }

  try {
    const response = await fetch(
      `https://api.dev.runwayml.com/v1/tasks/${taskId}`,
      {
        method: "GET",
        headers: {
          "Authorization":
            `Bearer ${process.env.RUNWAYML_API_SECRET}`,
          "X-Runway-Version": "2024-11-06"
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Video holatini olishda xatolik"
      });
    }

    return res.status(200).json({
      status: data.status,
      output: data.output || null
    });

  } catch (error) {
    return res.status(500).json({
      error: "Server xatosi"
    });
  }
}