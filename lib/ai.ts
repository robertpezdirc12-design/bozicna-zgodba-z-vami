import { Order } from "./orders";

export type GenerationResult = {
  demo: boolean;
  jobId?: string;
  message?: string;
};

export async function startFilmGeneration(order: Order): Promise<GenerationResult> {
  const apiKey = process.env.PIXAZO_API_KEY;
  const apiUrl = process.env.PIXAZO_API_URL;
  if (!apiKey || !apiUrl) {
    console.log("[ai demo] no Pixazo key – film will be made manually for order", order.id);
    return { demo: true, message: "AI servis ni povezan; film izdela lastnik ročno." };
  }
  const prompt = [
    order.story,
    order.people ? `People: ${order.people}` : "",
    order.dedication ? `Dedication: ${order.dedication}` : "",
    "Cinematic Christmas short film, warm festive mood, high quality.",
  ]
    .filter(Boolean)
    .join(" ");
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        duration: 8,
        aspect_ratio: "16:9",
        resolution: "1080p",
        generate_audio: true,
        webhook: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/api/webhooks/pixazo?secret=${encodeURIComponent(
          process.env.PIXAZO_WEBHOOK_SECRET || ""
        )}`,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { request_id?: string; job_id?: string; id?: string };
    if (!res.ok) {
      console.error("[ai] Pixazo error", res.status, data);
      return { demo: false, message: "AI servis je vrnil napako." };
    }
    return { demo: false, jobId: data.request_id || data.job_id || data.id };
  } catch (e) {
    console.error("[ai] Pixazo request failed", e);
    return { demo: false, message: "AI servis ni dosegljiv." };
  }
}