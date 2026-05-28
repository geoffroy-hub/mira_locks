// admin-stats — Dashboard: ventes, revenus, stats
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
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (!profile || profile.role !== "admin") {
      return new Response(JSON.stringify({ error: "Accès admin requis" }), { status: 403 });
    }

    const url = new URL(req.url);
    const period = url.searchParams.get("period") || "30d";
    const days = parseInt(period) || 30;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    // Revenus totaux
    const { data: revenus } = await supabase
      .from("commandes")
      .select("total, created_at")
      .gte("created_at", startDate)
      .eq("statut", "livre");

    const totalRevenus = revenus?.reduce((sum, c) => sum + c.total, 0) || 0;

    // Commandes par statut
    const { data: commandes } = await supabase.from("commandes").select("statut");
    const parStatut = commandes?.reduce((acc: any, c) => { acc[c.statut] = (acc[c.statut] || 0) + 1; return acc; }, {}) || {};

    // Top produits
    const { data: topProduits } = await supabase.rpc("get_top_produits", { days_ago: days });

    // Stock faible (< 5)
    const { data: stockFaible } = await supabase.from("produits").select("id, nom, stock").lt("stock", 5).eq("actif", true);

    // Nouveaux clients
    const { data: nouveauxClients } = await supabase
      .from("profiles")
      .select("id", { count: "exact" })
      .gte("created_at", startDate);

    // Messages non lus
    const { count: messagesNonLus } = await supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .eq("lu", false);

    return new Response(JSON.stringify({
      periode: `${days} jours`,
      revenus: totalRevenus,
      commandes_par_statut: parStatut,
      top_produits: topProduits || [],
      stock_faible: stockFaible || [],
      nouveaux_clients: nouveauxClients?.length || 0,
      messages_non_lus: messagesNonLus || 0,
    }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
