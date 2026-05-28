// generate-receipt — Générer facture PDF
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const url = new URL(req.url);
    const orderId = url.searchParams.get("orderId");
    if (!orderId) return new Response(JSON.stringify({ error: "orderId requis" }), { status: 400 });

    const { data: order, error } = await supabase
      .from("commandes")
      .select("*")
      .eq("id", orderId)
      .single();
    if (error || !order) throw new Error("Commande introuvable");

    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8"><title>Facture Miralocks</title>
      <style>
        body { font-family: Arial; max-width: 800px; margin: 40px auto; }
        h1 { color: #0C3320; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
        .total { font-size: 1.2em; font-weight: bold; color: #0C3320; }
      </style>
      </head>
      <body>
        <h1>Facture Miralocks</h1>
        <p>Commande #${order.id.slice(0, 8)}</p>
        <p>Date: ${new Date(order.created_at).toLocaleDateString("fr-FR")}</p>
        <p>Client: ${order.client_nom}</p>
        <p>Email: ${order.client_email}</p>
        <table>
          <tr><th>Article</th><th>Qté</th><th>Prix</th></tr>
          ${JSON.parse(order.items).map((i: any) => `<tr><td>${i.nom}</td><td>${i.qty}</td><td>${i.prix} FCFA</td></tr>`).join("")}
        </table>
        <p class="total">Total: ${order.total} FCFA</p>
        <p>Statut: ${order.statut}</p>
        <p>Merci pour votre confiance !</p>
      </body>
      </html>
    `;

    // Retourner HTML (peut être converti en PDF avec API externe)
    return new Response(html, {
      headers: { "Content-Type": "text/html" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
