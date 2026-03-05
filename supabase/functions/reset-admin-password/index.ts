import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async () => {
  const supabaseAdmin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  const email = "admin@collegecarts.in";
  const newPassword = Deno.env.get("ADMIN_PASSWORD") || "SecureAdmin@2026!";

  // Find the admin user
  const { data: users } = await supabaseAdmin.auth.admin.listUsers();
  const adminUser = users?.users?.find((u) => u.email === email);

  if (!adminUser) {
    return new Response(
      JSON.stringify({ error: "Admin user not found" }), 
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }

  // Update the password
  const { data, error } = await supabaseAdmin.auth.admin.updateUserById(
    adminUser.id,
    { password: newPassword }
  );

  if (error) {
    return new Response(
      JSON.stringify({ error: error.message }), 
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({ 
      success: true, 
      message: "Admin password updated successfully",
      userId: adminUser.id,
      email: email
    }), 
    { headers: { "Content-Type": "application/json" } }
  );
});
