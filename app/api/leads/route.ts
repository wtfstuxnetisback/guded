import { validateLeadPayload } from "@/src/lib/lead-validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "JSON inválido." }, { status: 400 });
  }

  const validation = validateLeadPayload(body);
  if (!validation.ok) {
    return Response.json({ ok: false, errors: validation.errors }, { status: 422 });
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "guded-site",
        receivedAt: new Date().toISOString(),
        lead: validation.data,
      }),
    });

    if (!webhookResponse.ok) {
      return Response.json({ ok: false, message: "Webhook indisponível." }, { status: 502 });
    }

    return Response.json({ ok: true, mode: "webhook" });
  }

  return Response.json({
    ok: true,
    mode: "preview",
    message: "Lead validado. Configure LEAD_WEBHOOK_URL para envio automático.",
  });
}
