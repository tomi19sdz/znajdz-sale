// Połączenie z bazą Supabase (Project Settings → API w panelu Supabase).
// Puste wartości = tryb lokalny: konto i ulubione sale zapisuje tylko ta przeglądarka.
// Klucz "anon public" może być jawny – dostęp do danych chronią reguły RLS w bazie (supabase/schema.sql).
window.ZS_CONFIG = {
  supabaseUrl: '',      // np. 'https://abcdefghijkl.supabase.co'
  supabaseAnonKey: ''   // np. 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
};
