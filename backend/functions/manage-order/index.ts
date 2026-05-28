// manage-order — Admin: update status, cancel, refund
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  if (!["POST", "PATCH", "DELETE"].includes(req.method)) {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (!profile || profile.role !== "admin") {
      return new Response(JSON.stringify({ error: "Accès admin requis" }), { status: 403 });
    }

    const { orderId, action, status, notes } = await req.json();
    if (!orderId || !action) {
      return new Response(JSON.stringify({ error: "orderId et action requis" }), { status: 400 });
    }

    let updateData: any = {};
    switch (action) {
      case "update_status":
        updateData.statut = status;
        break;
      case "cancel":
        updateData.statut = "annule";
        break;
      case "refund":
        updateData.statut = "rembourse";
        break;
      case "add_notes":
        updateData.notes = notes;
        break;
      default:
        return new Response(JSON.stringify({ error: "Action invalide" }), { status: 400 });
    }

    const { data, error } = await supabase
      .from("commandes")
      .update(updateData)
      .eq("id", orderId)
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify({ success: true, order: data }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
