// newsletter — Abonnés + envoi newsletter
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const body = await req.json();
    const { action, email, name, subject, html } = body;

    if (action === "subscribe") {
      const { data, error } = await supabase
        .from("newsletter_subscribers")
        .upsert({ email, nom: name }, { onConflict: "email" })
        .select()
        .single();
      if (error) throw error;
      return new Response(JSON.stringify({ success: true, subscriber: data }));
    }

    if (action === "unsubscribe") {
      await supabase.from("newsletter_subscribers").update({ actif: false }).eq("email", email);
      return new Response(JSON.stringify({ success: true }));
    }

    // Actions admin (nécessitent auth)
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace("Bearer ", "");
    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });

    if (action === "send") {
      const resendKey = Deno.env.get("RESEND_API_KEY");
      const { data: subs } = await supabase.from("newsletter_subscribers").select("email").eq("actif", true);
      if (resendKey && subs) {
        for (const sub of subs) {
          await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${resendKey}` },
            body: JSON.stringify({ from: "Miralocks <noreply@miralocks.com>", to: sub.email, subject, html }),
          });
        }
      }
      return new Response(JSON.stringify({ success: true, count: subs?.length || 0 }));
    }

    if (action === "list") {
      const { data } = await supabase.from("newsletter_subscribers").select("*");
      return new Response(JSON.stringify(data));
    }

    return new Response(JSON.stringify({ error: "Action invalide" }), { status: 400 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
