// notify-contact — Notification admin nouveau message contact
import { serve } from "https://deno.land/x/supabase@0.36.3/functions/shared/serve.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const { messageId } = await req.json();
    if (!messageId) return new Response(JSON.stringify({ error: "messageId requis" }), { status: 400 });

    const { data: msg, error } = await supabase
      .from("contact_messages")
      .select("*")
      .eq("id", messageId)
      .single();
    if (error || !msg) throw new Error("Message introuvable");

    const resendKey = Deno.env.get("RESEND_API_KEY");
    const adminEmail = Deno.env.get("ADMIN_EMAIL");

    if (resendKey && adminEmail) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: "Miralocks <noreply@miralocks.com>",
          to: adminEmail,
          subject: `Nouveau message de contact: ${msg.sujet || "Sans sujet"}`,
          html: `
            <h1>Nouveau message de contact</h1>
            <p><strong>Nom:</strong> ${msg.nom}</p>
            <p><strong>Email:</strong> ${msg.email}</p>
            <p><strong>Message:</strong></p>
            <p>${msg.message}</p>
            <a href="${Deno.env.get("SITE_URL")}/admin.html#messages">Voir dans l'admin</a>
          `,
        }),
      });
    }

    return new Response(JSON.stringify({ success: true }));
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
