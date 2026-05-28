// search — Recherche full-text produits + blog
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  const url = new URL(req.url);
  const q = url.searchParams.get("q") || "";
  const type = url.searchParams.get("type") || "all";
  const limit = parseInt(url.searchParams.get("limit") || "20");

  const results: any = {};

  if (type === "all" || type === "product") {
    const { data } = await supabase
      .from("produits")
      .select("id, nom, prix, image_url, categorie")
      .or(`nom.ilike.%${q}%,description.ilike.%${q}%`)
      .eq("actif", true)
      .limit(limit);
    results.products = data || [];
  }

  if (type === "all" || type === "blog") {
    const { data } = await supabase
      .from("blog_posts")
      .select("id, titre, slug, image_url")
      .or(`titre.ilike.%${q}%,contenu.ilike.%${q}%`)
      .eq("publie", true)
      .limit(limit);
    results.blog = data || [];
  }

  return new Response(JSON.stringify(results), {
    headers: { "Content-Type": "application/json" },
  });
});
