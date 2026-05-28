// process-payment — Initier un paiement (KKiaPay / PayGate / FedaPay / Cash)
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
    const { orderId, method, phone, amount } = await req.json();
    if (!orderId || !method) {
      return new Response(JSON.stringify({ error: "orderId et method requis" }), { status: 400 });
    }

    // Récupérer la commande
    const { data: order, error } = await supabase
      .from("commandes")
      .select("*")
      .eq("id", orderId)
      .single();

    if (error || !order) {
      return new Response(JSON.stringify({ error: "Commande introuvable" }), { status: 404 });
    }

    const montant = amount || order.total;
    let result: any = {};

    switch (method.toLowerCase()) {
      case "kkiapay":
        result = await initKkiapay(order, montant, phone);
        break;
      case "paygate":
        result = await initPaygate(order, montant);
        break;
      case "fedapay":
        result = await initFedapay(order, montant);
        break;
      case "cash":
        result = { success: true, immediate: true, message: "Paiement en espèces à la livraison" };
        break;
      default:
        return new Response(JSON.stringify({ error: "Méthode non supportée" }), { status: 400 });
    }

    // Mettre à jour la commande avec la méthode
    await supabase
      .from("commandes")
      .update({ methode_paiement: method })
      .eq("id", orderId);

    return new Response(JSON.stringify(result), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});

async function initKkiapay(order: any, amount: number, phone?: string) {
  const publicKey = Deno.env.get("KKIAPAY_PUBLIC_KEY");
  const sandbox = Deno.env.get("KKIAPAY_SANDBOX") === "true";

  const payload = {
    amount,
    callback_url: `${Deno.env.get("SUPABASE_URL")}/functions/v1/payment-callback`,
    back_url: `${Deno.env.get("SITE_URL")}/suivi.html?order=${order.id}`,
    phone_number: phone,
    sandbox,
    key: publicKey,
    data: JSON.stringify({ order_id: order.id }),
  };

  const resp = await fetch("https://api.kkiapay.me/api/v1/payment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await resp.json();
  return {
    success: true,
    transactionId: data.transactionId,
    authorizeUrl: data.authorize_url,
    promptSent: !!phone,
  };
}

async function initPaygate(order: any, amount: number) {
  const apiKey = Deno.env.get("PAYGATE_API_KEY");
  const merchantId = Deno.env.get("PAYGATE_MERCHANT_ID");

  const payload = {
    amount: Math.round(amount * 655.957), // XOF
    currency: "XOF",
    merchant_id: merchantId,
    callback_url: `${Deno.env.get("SUPABASE_URL")}/functions/v1/payment-callback`,
    return_url: `${Deno.env.get("SITE_URL")}/suivi.html?order=${order.id}`,
    reference: order.id,
  };

  const resp = await fetch("https://paygateglobal.com/api/v1/payment", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey!,
    },
    body: JSON.stringify(payload),
  });

  const data = await resp.json();
  return {
    success: true,
    transactionId: data.token,
    authorizeUrl: data.url,
  };
}

async function initFedapay(order: any, amount: number) {
  const secretKey = Deno.env.get("FEDAPAY_SECRET_KEY");

  const payload = {
    amount: Math.round(amount * 655.957),
    currency: { iso: "XOF" },
    description: `Commande Miralocks ${order.id}`,
    callback_url: `${Deno.env.get("SUPABASE_URL")}/functions/v1/payment-callback`,
    cancel_url: `${Deno.env.get("SITE_URL")}/boutique.html`,
  };

  const resp = await fetch("https://api.fedapay.com/v1/transactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${secretKey}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await resp.json();
  return {
    success: true,
    transactionId: data.id,
    authorizeUrl: data.payment_url,
  };
}
