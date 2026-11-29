// ============================================================================
// Timeverse Hackathon 2026 - Supabase & Payment Configuration
// ============================================================================
// Replace the placeholder values below with your actual Supabase project keys
// from: Supabase Dashboard -> Project Settings -> API
// ============================================================================

window.TIMEVERSE_CONFIG = {
    // 1. Supabase Project URL (e.g., "https://abcdefghijklmno.supabase.co")
    SUPABASE_URL: "https://vaexfjggzzzcwisifewk.supabase.co",

    // 2. Supabase Anon / Public Key
    SUPABASE_ANON_KEY: "sb_publishable_yPtxv3gYYOy8OQrhCPKEkg_raS_z3SN",

    // 3. Storage Bucket Name for payment screenshots (must match supabase-setup.sql)
    STORAGE_BUCKET: "payment-screenshots",

    // 4. Payment QR & Fee Settings (Per person ₹100, Team size 2-3)
    FEE_PER_PERSON: 100,
    PAYMENT_QR_BY_SIZE: {
        2: "./QRcode200.jpeg",
        3: "./Qrcode%20300.jpeg"
    },
    PAYMENT_QR_IMAGE_URL: "./QRcode200.jpeg",
    UPI_ID: "kishanprajpati154@okhdfcbank",
    PAYEE_NAME: "Tantra Utsav - Timeverse Hackathon",
    REGISTRATION_FEE_TEXT: "₹100 per person (2 Members: ₹200 | 3 Members: ₹300)",

    // 5. Confirmation Email Settings (from tantrautsav26@gmail.com — No Supabase needed)
    ORGANIZER_EMAIL: "tantrautsav26@gmail.com",
    // Option A (Recommended, Free with Gmail): Google Apps Script Web App URL deployed from tantrautsav26@gmail.com
    GOOGLE_SCRIPT_EMAIL_URL: "https://script.google.com/macros/s/AKfycbySF1eTHga7F2ZGLgJkdc6LzbxAbVychEB1ekIB3g1nU6tZ9V3Gp1rozWIAVP97QW29Fg/exec",
    // Option B: EmailJS client-side credentials connected to tantrautsav26@gmail.com
    EMAILJS_PUBLIC_KEY: "1-eWLNdXjKaaWLJ6l",
    EMAILJS_SERVICE_ID: "tantrautsav26kp@",
    EMAILJS_TEMPLATE_ID: "template_c03xqe7",
    // Option C (Disabled by default): Supabase Edge Function
    ENABLE_EMAIL_EDGE_FUNCTION: false
};

