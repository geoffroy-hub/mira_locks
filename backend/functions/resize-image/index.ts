// resize-image — Redimensionnement images
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

    const { imageUrl, size } = await req.json();
    if (!imageUrl) return new Response(JSON.stringify({ error: "imageUrl requis" }), { status: 400 });

    const sizes: Record<string, number> = {
      thumb: 150,
      small: 400,
      medium: 800,
      large: 1200,
    };
    const width = sizes[size] || 800;

    // Utiliser l'API Supabase Storage pour redimensionner via transformation
    const url = new URL(imageUrl);
    const path = url.pathname.split("/public/")[1];
    if (!path) throw new Error("URL invalide");

    const transformedUrl = `${Deno.env.get("SUPABASE_URL")}/storage/v1/render/image/public/${path}?width=${width}&quality=80`;

    return new Response(JSON.stringify({ success: true, url: transformedUrl }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
