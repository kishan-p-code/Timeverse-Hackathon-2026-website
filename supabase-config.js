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

    // 5. Confirmation Email Settings (EmailJS client-side only — tantrautsav26@gmail.com)
    ORGANIZER_EMAIL: "tantrautsav26@gmail.com",
    EMAILJS_PUBLIC_KEY: "1-eWLNdXjKaaWLJ6l",
    EMAILJS_SERVICE_ID: "tantrautsav26kp@",
    EMAILJS_TEMPLATE_ID: "template_coknkiq"
};

