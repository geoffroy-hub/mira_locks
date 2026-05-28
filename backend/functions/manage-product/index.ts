// manage-product — Admin: CRUD produits + bulk import
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  const authHeader = req.headers.get("Authorization") || "";
  const token = authHeader.replace("Bearer ", "");
  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || profile.role !== "admin") {
    return new Response(JSON.stringify({ error: "Accès admin requis" }), { status: 403 });
  }

  try {
    if (req.method === "POST") {
      const body = await req.json();
      if (body.action === "bulk") {
        const { products } = body;
        const { data, error } = await supabase.from("produits").insert(products).select();
        if (error) throw error;
        return new Response(JSON.stringify({ success: true, products: data }), { status: 201 });
      } else {
        const { data, error } = await supabase.from("produits").insert(body).select().single();
        if (error) throw error;
        return new Response(JSON.stringify({ success: true, product: data }), { status: 201 });
      }
    } else if (req.method === "PUT") {
      const { id, ...updateData } = await req.json();
      const { data, error } = await supabase.from("produits").update(updateData).eq("id", id).select().single();
      if (error) throw error;
      return new Response(JSON.stringify({ success: true, product: data }));
    } else if (req.method === "DELETE") {
      const { id } = await req.json();
      const { error } = await supabase.from("produits").delete().eq("id", id);
      if (error) throw error;
      return new Response(JSON.stringify({ success: true }));
    }
    return new Response("Method not allowed", { status: 405 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
