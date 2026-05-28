// coupons — Codes promo (créer, valider, gérer)
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const body = await req.json();
    const { action, code, cartTotal } = body;

    if (action === "validate") {
      const { data: coupon } = await supabase
        .from("coupons")
        .select("*")
        .eq("code", code)
        .eq("actif", true)
        .single();

      if (!coupon) return new Response(JSON.stringify({ error: "Code invalide" }), { status: 400 });

      const now = new Date();
      if (coupon.date_debut && new Date(coupon.date_debut) > now) throw new Error("Code pas encore actif");
      if (coupon.date_fin && new Date(coupon.date_fin) < now) throw new Error("Code expiré");
      if (coupon.max_utilisations && coupon.utilisations >= coupon.max_utilisations) throw new Error("Code épuisé");

      let discount = 0;
      if (coupon.type === "percentage") {
        discount = cartTotal * (coupon.valeur / 100);
      } else {
        discount = coupon.valeur;
      }

      return new Response(JSON.stringify({ success: true, discount, coupon }));
    }

    // Admin actions
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "");
    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

    if (action === "create") {
      const { data, error } = await supabase.from("coupons").insert(body).select().single();
      if (error) throw error;
      return new Response(JSON.stringify({ success: true, coupon: data }));
    }

    if (action === "list") {
      const { data } = await supabase.from("coupons").select("*");
      return new Response(JSON.stringify(data));
    }

    return new Response(JSON.stringify({ error: "Action invalide" }), { status: 400 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
