// payment-callback — Webhook confirmation paiement
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const payload = await req.json();

    // Logger le webhook
    await supabase
      .from("webhook_logs")
      .insert({
        source: payload.source || "unknown",
        event_type: payload.event || payload.status,
        payload,
      });

    // Extraire order_id selon la source
    let orderId = null;
    let status = "en_attente";

    if (payload.transactionId || payload.data?.order_id) {
      // KKiaPay
      orderId = payload.data?.order_id || payload.order_id;
      status = payload.status === "SUCCESS" ? "confirme" : "annule";
    } else if (payload.token) {
      // PayGate
      orderId = payload.reference;
      status = payload.status === "approved" ? "confirme" : "annule";
    } else if (payload.id) {
      // FedaPay
      orderId = payload.description?.match(/([a-f0-9-]{36})/)?.[1];
      status = payload.status === "approved" ? "confirme" : "annule";
    }

    if (!orderId) {
      return new Response(JSON.stringify({ error: "order_id manquant" }), { status: 400 });
    }

    // Mettre à jour la commande
    const updateData: any = { statut: status };
    if (payload.transactionId) updateData.transaction_id = payload.transactionId;

    const { error } = await supabase
      .from("commandes")
      .update(updateData)
      .eq("id", orderId);

    if (error) throw error;

    // Si confirmé, envoyer notification
    if (status === "confirme") {
      await fetch(`${Deno.env.get("SUPABASE_URL")}/functions/v1/notify-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, type: "confirmation" }),
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
