import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error('❌ Error: VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in your .env file.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const adminEmail = 'saichandrakiranuppalapati@gmail.com';
const adminPassword = 'Sai_kiran@45b4';

async function bootstrapAdmin() {
  console.log(`🚀 Bootstrapping admin user: ${adminEmail}...`);

  // 1. Create User in Auth
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email: adminEmail,
    password: adminPassword,
    email_confirm: true
  });

  if (authError) {
    if (authError.message.includes('already registered')) {
      console.log('✅ Admin user already exists in Supabase Auth.');
    } else {
      console.error('❌ Error creating auth user:', authError.message);
      return;
    }
  } else {
    console.log('✨ Admin user created in Supabase Auth successfully!');
  }

  // 2. Add to admin_users table
  console.log(`📝 Registering user in admin_users table...`);
  const { error: dbError } = await supabase
    .from('admin_users')
    .upsert({ email: adminEmail, role: 'admin' }, { onConflict: 'email' });

  if (dbError) {
    console.error('❌ Error adding user to admin_users table:', dbError.message);
  } else {
    console.log('✅ User registered as admin in database successfully!');
  }
}

bootstrapAdmin();

