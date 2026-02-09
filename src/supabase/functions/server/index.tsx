import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Initialize Supabase client
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY') || '';

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-ef9a48d5/health", (c) => {
  return c.json({ status: "ok" });
});

// Submit rental request
app.post("/make-server-ef9a48d5/rental-request", async (c) => {
  try {
    const requestData = await c.req.json();
    
    // Generate unique ID for this request
    const requestId = `rental_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    
    // Save to KV store
    await kv.set(requestId, {
      ...requestData,
      submittedAt: new Date().toISOString(),
      status: 'pending'
    });
    
    // Send email
    const emailSent = await sendRentalEmail(requestData);
    
    console.log(`Rental request saved: ${requestId}, Email sent: ${emailSent}`);
    
    return c.json({ 
      success: true, 
      requestId,
      emailSent,
      message: 'Ihre Anfrage wurde erfolgreich übermittelt!' 
    });
    
  } catch (error) {
    console.error('Error processing rental request:', error);
    return c.json({ 
      success: false, 
      error: 'Ein Fehler ist aufgetreten beim Speichern Ihrer Anfrage.' 
    }, 500);
  }
});

// Get all rental requests (for admin purposes)
app.get("/make-server-ef9a48d5/rental-requests", async (c) => {
  try {
    const requests = await kv.getByPrefix('rental_');
    return c.json({ success: true, requests });
  } catch (error) {
    console.error('Error fetching rental requests:', error);
    return c.json({ 
      success: false, 
      error: 'Fehler beim Abrufen der Anfragen.' 
    }, 500);
  }
});

// ==================== AUTH ENDPOINTS ====================

// Sign up - Create new user account
// Automatically confirms the user's email since an email server hasn't been configured.
app.post("/make-server-ef9a48d5/auth/signup", async (c) => {
  try {
    const { email, password, firstName, lastName, phone } = await c.req.json();
    
    if (!email || !password) {
      return c.json({ 
        success: false, 
        error: 'E-Mail und Passwort sind erforderlich.' 
      }, 400);
    }
    
    // Create user with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Automatically confirm the user's email since an email server hasn't been configured.
      user_metadata: {
        first_name: firstName,
        last_name: lastName,
        phone: phone || '',
      }
    });
    
    if (error) {
      console.error('Signup error:', error);
      return c.json({ 
        success: false, 
        error: error.message || 'Fehler beim Erstellen des Kontos.' 
      }, 400);
    }
    
    console.log(`New user created: ${email}`);
    
    return c.json({ 
      success: true,
      message: 'Konto erfolgreich erstellt!',
      user: {
        id: data.user?.id,
        email: data.user?.email,
      }
    });
    
  } catch (error) {
    console.error('Error during signup:', error);
    return c.json({ 
      success: false, 
      error: 'Ein Fehler ist aufgetreten beim Erstellen des Kontos.' 
    }, 500);
  }
});

// Get user profile (protected route)
app.get("/make-server-ef9a48d5/auth/profile", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ 
        success: false, 
        error: 'Nicht autorisiert.' 
      }, 401);
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      console.error('Authorization error while getting user profile:', error);
      return c.json({ 
        success: false, 
        error: 'Nicht autorisiert.' 
      }, 401);
    }
    
    return c.json({ 
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.user_metadata?.first_name,
        lastName: user.user_metadata?.last_name,
        phone: user.user_metadata?.phone,
        createdAt: user.created_at,
      }
    });
    
  } catch (error) {
    console.error('Error getting user profile:', error);
    return c.json({ 
      success: false, 
      error: 'Fehler beim Abrufen des Profils.' 
    }, 500);
  }
});

// Update user profile (protected route)
app.put("/make-server-ef9a48d5/auth/profile", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ 
        success: false, 
        error: 'Nicht autorisiert.' 
      }, 401);
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !user) {
      console.error('Authorization error while updating user profile:', authError);
      return c.json({ 
        success: false, 
        error: 'Nicht autorisiert.' 
      }, 401);
    }
    
    const { firstName, lastName, phone } = await c.req.json();
    
    // Update user metadata
    const { data, error } = await supabaseAdmin.auth.admin.updateUserById(
      user.id,
      {
        user_metadata: {
          first_name: firstName,
          last_name: lastName,
          phone: phone,
        }
      }
    );
    
    if (error) {
      console.error('Error updating user profile:', error);
      return c.json({ 
        success: false, 
        error: 'Fehler beim Aktualisieren des Profils.' 
      }, 500);
    }
    
    console.log(`User profile updated: ${user.email}`);
    
    return c.json({ 
      success: true,
      message: 'Profil erfolgreich aktualisiert!',
    });
    
  } catch (error) {
    console.error('Error updating user profile:', error);
    return c.json({ 
      success: false, 
      error: 'Fehler beim Aktualisieren des Profils.' 
    }, 500);
  }
});

// Get user's rental requests (protected route)
app.get("/make-server-ef9a48d5/auth/my-rentals", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ 
        success: false, 
        error: 'Nicht autorisiert.' 
      }, 401);
    }
    
    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      console.error('Authorization error while getting user rentals:', error);
      return c.json({ 
        success: false, 
        error: 'Nicht autorisiert.' 
      }, 401);
    }
    
    // Get all rental requests and filter by user email
    const allRequests = await kv.getByPrefix('rental_');
    const userRequests = allRequests.filter((req: any) => req.email === user.email);
    
    return c.json({ 
      success: true,
      rentals: userRequests
    });
    
  } catch (error) {
    console.error('Error getting user rentals:', error);
    return c.json({ 
      success: false, 
      error: 'Fehler beim Abrufen der Mietanfragen.' 
    }, 500);
  }
});

// Function to send email via Resend
async function sendRentalEmail(data: any): Promise<boolean> {
  try {
    const vehicleTypeLabels: { [key: string]: string } = {
      small: 'Small Van – City size (L1H1)',
      medium: 'Medium Van – Standard (L2H2)',
      large: 'Large Van – Long cargo (L3H2)',
      any: 'Beliebig verfügbar'
    };

    const rentalDurationLabels: { [key: string]: string } = {
      daily: 'Täglich (1-6 Tage)',
      weekly: 'Wöchentlich (1-4 Wochen)',
      monthly: 'Monatlich (1-12 Monate)',
      longterm: 'Langzeit (12+ Monate)'
    };

    const emailHtml = `
      <h2>Neue Van-Mietanfrage - Autogalerie Reutlingen</h2>
      
      <h3>FIRMENDETAILS</h3>
      <ul>
        <li><strong>Land:</strong> ${data.country}</li>
        <li><strong>Firmenname:</strong> ${data.companyName}</li>
        <li><strong>Straße:</strong> ${data.street}</li>
        <li><strong>PLZ:</strong> ${data.zipCode}</li>
        <li><strong>Stadt:</strong> ${data.city}</li>
        <li><strong>Bundesland:</strong> ${data.state}</li>
        <li><strong>Steuernummer:</strong> ${data.taxId || 'Nicht angegeben'}</li>
      </ul>
      
      <h3>KONTAKTPERSON</h3>
      <ul>
        <li><strong>Name:</strong> ${data.firstName} ${data.lastName}</li>
        <li><strong>Position:</strong> ${data.position}</li>
        <li><strong>E-Mail:</strong> ${data.email}</li>
        <li><strong>Telefon:</strong> ${data.phone}</li>
      </ul>
      
      <h3>MIETDETAILS</h3>
      <ul>
        <li><strong>Fahrzeugtyp:</strong> ${vehicleTypeLabels[data.vehicleType] || data.vehicleType}</li>
        <li><strong>Mietdauer:</strong> ${rentalDurationLabels[data.rentalDuration] || data.rentalDuration}</li>
        <li><strong>Startdatum:</strong> ${data.startDate}</li>
        <li><strong>Zusätzliche Notizen:</strong> ${data.additionalNotes || 'Keine'}</li>
      </ul>
      
      <hr>
      <p><small>Eingereicht am: ${new Date().toLocaleString('de-DE')}</small></p>
    `;

    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    
    if (!resendApiKey) {
      console.log('RESEND_API_KEY not configured. Email not sent.');
      return false;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Autogalerie Reutlingen <onboarding@resend.dev>',
        to: ['volkanfucucu9@gmail.com'],
        subject: `Van-Mietanfrage - ${data.companyName}`,
        html: emailHtml,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Resend API error:', error);
      return false;
    }

    console.log('Email sent successfully via Resend');
    return true;
    
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

Deno.serve(app.fetch);