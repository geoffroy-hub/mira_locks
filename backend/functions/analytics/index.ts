// analytics — Tracking page views, conversions
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    if (req.method === "POST") {
      // Tracker un événement
      const body = await req.json();
      const { event, page, sessionId, data } = body;

      await supabase.from("analytics_events").insert({
        event_type: event,
        page,
        session_id: sessionId,
        data,
      });

      return new Response(JSON.stringify({ success: true }));
    }

    // Stats admin
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "");
    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

    const url = new URL(req.url);
    const period = url.searchParams.get("period") || "30d";
    const days = parseInt(period) || 30;
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

    const { data: events } = await supabase
      .from("analytics_events")
      .select("event_type, created_at")
      .gte("created_at", startDate);

    const stats = events?.reduce((acc: any, e) => {
      acc[e.event_type] = (acc[e.event_type] || 0) + 1;
      return acc;
    }, {}) || {};

    return new Response(JSON.stringify({ periode: `${days} jours`, events: stats }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
