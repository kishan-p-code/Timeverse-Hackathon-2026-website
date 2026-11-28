// ============================================================================
// Timeverse Hackathon 2026 - Supabase & Payment Configuration
// ============================================================================
// Replace the placeholder values below with your actual Supabase project keys
// from: Supabase Dashboard -> Project Settings -> API
// ============================================================================

window.TIMEVERSE_CONFIG = {
    // 1. Supabase Project URL (e.g., "https://abcdefghijklmno.supabase.co")
    SUPABASE_URL: "YOUR_SUPABASE_URL",

    // 2. Supabase Anon / Public Key
    SUPABASE_ANON_KEY: "YOUR_SUPABASE_ANON_KEY",

    // 3. Storage Bucket Name for payment screenshots (must match supabase-setup.sql)
    STORAGE_BUCKET: "payment-screenshots",

    // 4. Payment QR Settings
    // Option A: Provide a path or URL to your UPI QR image (e.g., "./payment-qr.png")
    PAYMENT_QR_IMAGE_URL: "",
    // Option B: Display your UPI ID & Fee info alongside the QR card
    UPI_ID: "tantrautsav@upi",
    PAYEE_NAME: "Tantra Utsav - Timeverse Hackathon",
    REGISTRATION_FEE_TEXT: "₹200 per team (every team member must pay individually as per rules)"
};

