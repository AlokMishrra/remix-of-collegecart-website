// @ts-nocheck
// NOTE: This file runs in Deno environment on Supabase Edge Functions
// TypeScript errors are editor-only and don't affect runtime
// The function is deployed and working correctly
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Parse request body
    const body = await req.json();
    console.log("Received request:", body);
    
    const { type, partnerEmail, partnerName, username, password } = body;

    // Get environment variables
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("SENDER_EMAIL") || "onboarding@resend.dev";
    
    console.log("Using sender email:", fromEmail);
    
    if (!resendApiKey) {
      console.error("RESEND_API_KEY not found");
      return new Response(
        JSON.stringify({ error: "RESEND_API_KEY not configured" }), 
        { 
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 500 
        }
      );
    }

    // Simple email with username and password
    const subject = "Your CollegeCart Login Credentials";
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                
                <!-- Header with Logo -->
                <tr>
                  <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center;">
                    <img src="https://remix-of-collegecart-website.vercel.app/logo.png" alt="CollegeCart" style="height: 50px; margin-bottom: 10px;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold;">Welcome to CollegeCart</h1>
                  </td>
                </tr>
                
                <!-- Content -->
                <tr>
                  <td style="padding: 40px 30px;">
                    <p style="color: #333333; font-size: 16px; line-height: 1.5; margin: 0 0 20px 0;">
                      Hello <strong>${partnerName}</strong>,
                    </p>
                    
                    <p style="color: #333333; font-size: 16px; line-height: 1.5; margin: 0 0 20px 0;">
                      Your portal login credentials have been created. Please use the following details to access your account:
                    </p>
                    
                    <!-- Credentials Box -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border: 2px solid #667eea; border-radius: 8px; margin: 20px 0;">
                      <tr>
                        <td style="padding: 25px;">
                          <p style="color: #333333; font-size: 14px; margin: 0 0 12px 0;">
                            <strong style="color: #667eea; font-size: 16px;">Username:</strong><br>
                            <span style="font-size: 18px; color: #000000; font-weight: 600;">${username}</span>
                          </p>
                          <p style="color: #333333; font-size: 14px; margin: 0;">
                            <strong style="color: #667eea; font-size: 16px;">Password:</strong><br>
                            <span style="font-size: 18px; color: #000000; font-weight: 600;">${password}</span>
                          </p>
                        </td>
                      </tr>
                    </table>
                    
                    <!-- Login Button -->
                    <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                      <tr>
                        <td align="center">
                          <a href="https://collegecart.base44.app/Delivery" style="display: inline-block; padding: 14px 40px; background-color: #667eea; color: #ffffff; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
                            Access Your Portal
                          </a>
                        </td>
                      </tr>
                    </table>
                    
                    <p style="color: #666666; font-size: 14px; line-height: 1.5; margin: 20px 0 0 0;">
                      If you have any questions, please contact our support team.
                    </p>
                  </td>
                </tr>
                
                <!-- Footer -->
                <tr>
                  <td style="background-color: #f8f9fa; padding: 20px 30px; text-align: center; border-top: 1px solid #e0e0e0;">
                    <p style="color: #999999; font-size: 12px; margin: 0;">
                      © 2026 CollegeCart. All rights reserved.
                    </p>
                    <p style="color: #999999; font-size: 12px; margin: 5px 0 0 0;">
                      This is an automated message. Please do not reply to this email.
                    </p>
                  </td>
                </tr>
                
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    console.log("Sending email to:", partnerEmail);

    // Send email via Resend API
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [partnerEmail],
        subject: subject,
        html: html,
      }),
    });

    const resendData = await resendResponse.json();
    console.log("Resend response:", resendData);

    if (!resendResponse.ok) {
      console.error("Resend API error:", resendData);
      return new Response(
        JSON.stringify({ error: resendData.message || "Failed to send email" }), 
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: resendResponse.status,
        }
      );
    }

    return new Response(
      JSON.stringify({ success: true, id: resendData.id }), 
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );

  } catch (error) {
    console.error("Function error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), 
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
