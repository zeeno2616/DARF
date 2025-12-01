// app/api/user/profile/route.ts
import { type NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  try {
    // The `getUser` method automatically reads the auth cookie and validates the session.
    // This replaces the need for the `protect` middleware.
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
    }

    // Fetch the user's profile from your 'users' table.
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      if (profileError.code === 'PGRST116') { // Code for "Not Found"
        return NextResponse.json({ error: 'Profile not found.' }, { status: 404 });
      }
      // For other database errors
      return NextResponse.json({ error: `Database error: ${profileError.message}` }, { status: 500 });
    }

    // Return the found profile
    return NextResponse.json(profile);

  } catch (error: any) {
    return NextResponse.json({ error: `Internal Server Error: ${error.message}` }, { status: 500 });
  }
}
