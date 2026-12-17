import { COMPANY, BRAND_NAME } from "./config";

type SendResult = { ok: boolean; demo?: boolean; id?: string; error?: string };

export async function sendEmail(params: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.log("[email demo] would send to", params.to, params.subject);
    return { ok: true, demo: true };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: params.to,
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) return { ok: false, error: data.message || res.statusText };
    return { ok: true, id: data.id };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function notifyOwnerPaid(order: {
  id: string;
  buyerName: string;
  email: string;
  lengthId: string;
  addons: string[];
  priceCents: number;
  story: string;
  people: string;
  dedication: string;
  photos: { name: string; url?: string }[];
}): Promise<void> {
  const to = process.env.OWNER_NOTIFICATION_EMAIL || COMPANY.email;
  if (!to) return;
  const html = `
    <h2>Novo plačano naročilo #${order.id}</h2>
    <p><strong>Kupec:</strong> ${escapeHtml(order.buyerName)} &lt;${escapeHtml(order.email)}&gt;</p>
    <p><strong>Dolžina:</strong> ${escapeHtml(order.lengthId)} · <strong>Cena:</strong> ${(order.priceCents / 100).toFixed(2)} €</p>
    <p><strong>Dodatki:</strong> ${order.addons.length ? order.addons.map(escapeHtml).join(", ") : "brez"}</p>
    <p><strong>Osebe:</strong> ${escapeHtml(order.people || "-")}</p>
    <p><strong>Zgodba:</strong><br>${escapeHtml(order.story).replace(/\n/g, "<br>")}</p>
    <p><strong>Posvetilo:</strong> ${escapeHtml(order.dedication || "-")}</p>
    <p><strong>Fotografije:</strong> ${order.photos.map((p) => (p.url ? `<a href="${p.url}">${escapeHtml(p.name)}</a>` : escapeHtml(p.name))).join(", ") || "-"}</p>
  `;
  await sendEmail({ to, subject: `${BRAND_NAME}: novo naročilo #${order.id}`, html });
}

export async function confirmCustomerPaid(order: {
  id: string;
  buyerName: string;
  email: string;
  priceCents: number;
}): Promise<void> {
  const html = `
    <h2>Hvala za naročilo, ${escapeHtml(order.buyerName)}!</h2>
    <p>Vaše naročilo <strong>#${order.id}</strong> je potrjeno. Film bo pripravljen v 24 urah in ga boste prejeli po e-pošti.</p>
    <p>Znesek: <strong>${(order.priceCents / 100).toFixed(2)} €</strong> (enkratno plačilo, brez naročnine).</p>
    <p>Če imate vprašanja, odgovorite na to sporočilo.</p>
    <p>Lep pozdrav,<br>${escapeHtml(BRAND_NAME)}</p>
  `;
  await sendEmail({ to: order.email, subject: `${BRAND_NAME}: naročilo #${order.id} potrjeno`, html });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}