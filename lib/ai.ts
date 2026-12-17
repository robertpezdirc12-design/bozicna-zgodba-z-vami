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
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        order_id: order.id,
        story: order.story,
        people: order.people,
        dedication: order.dedication,
        duration_seconds: 90,
        images: order.photos.map((p) => p.url).filter(Boolean),
        webhook_url: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/api/webhooks/pixazo?secret=${encodeURIComponent(
          process.env.PIXAZO_WEBHOOK_SECRET || ""
        )}`,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { job_id?: string; id?: string };
    if (!res.ok) {
      console.error("[ai] Pixazo error", res.status, data);
      return { demo: false, message: "AI servis je vrnil napako." };
    }
    return { demo: false, jobId: data.job_id || data.id };
  } catch (e) {
    console.error("[ai] Pixazo request failed", e);
    return { demo: false, message: "AI servis ni dosegljiv." };
  }
}