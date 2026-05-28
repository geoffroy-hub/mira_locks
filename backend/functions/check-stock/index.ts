// check-stock — Vérification stock temps réel
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    if (req.method === "GET") {
      const url = new URL(req.url);
      const productId = url.searchParams.get("productId");
      if (!productId) return new Response(JSON.stringify({ error: "productId requis" }), { status: 400 });

      const { data, error } = await supabase
        .from("produits")
        .select("id, nom, stock, actif")
        .eq("id", productId)
        .single();
      if (error) throw error;
      return new Response(JSON.stringify(data));
    }

    if (req.method === "POST") {
      const { items } = await req.json();
      if (!items || !Array.isArray(items)) {
        return new Response(JSON.stringify({ error: "items array requis" }), { status: 400 });
      }

      const productIds = items.map((i: any) => i.id);
      const { data, error } = await supabase
        .from("produits")
        .select("id, nom, stock, actif")
        .in("id", productIds);
      if (error) throw error;

      // Vérifier disponibilité
      const unavailable = items.filter((item: any) => {
        const product = data?.find((p: any) => p.id === item.id);
        return !product || !product.actif || product.stock < item.qty;
      });

      return new Response(JSON.stringify({
        success: true,
        available: unavailable.length === 0,
        unavailable,
        products: data,
      }));
    }

    return new Response("Method not allowed", { status: 405 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
