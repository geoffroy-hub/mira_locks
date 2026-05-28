// notify-order — Emails confirmation/statut commande
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const { orderId, type } = await req.json();
    if (!orderId || !type) {
      return new Response(JSON.stringify({ error: "orderId et type requis" }), { status: 400 });
    }

    const { data: order, error } = await supabase
      .from("commandes")
      .select("*")
      .eq("id", orderId)
      .single();
    if (error || !order) throw new Error("Commande introuvable");

    const resendKey = Deno.env.get("RESEND_API_KEY");
    const siteUrl = Deno.env.get("SITE_URL");
    const adminEmail = Deno.env.get("ADMIN_EMAIL");

    let subject = "";
    let html = "";

    switch (type) {
      case "confirmation":
        subject = `Confirmation de commande #${order.id.slice(0, 8)}`;
        html = `
          <h1>Merci pour votre commande !</h1>
          <p>Votre commande a été confirmée et est en cours de traitement.</p>
          <p>Total : ${order.total} FCFA</p>
          <a href="${siteUrl}/suivi.html?order=${order.id}">Suivre ma commande</a>
        `;
        break;
      case "status_update":
        subject = `Mise à jour commande #${order.id.slice(0, 8)}`;
        html = `<h1>Statut mis à jour</h1><p>Nouveau statut : ${order.statut}</p>`;
        break;
      case "admin_notification":
        subject = `Nouvelle commande #${order.id.slice(0, 8)}`;
        html = `<h1>Nouvelle commande</h1><p>Client : ${order.client_nom}</p><p>Total : ${order.total} FCFA</p>`;
        break;
    }

    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: `Miralocks <noreply@miralocks.com>`,
          to: type === "admin_notification" ? adminEmail : order.client_email,
          subject,
          html,
        }),
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
