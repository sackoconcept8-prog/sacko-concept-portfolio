import { createClient } from 'npm:@supabase/supabase-js@2';

// Ilano — accès public aux démonstrations. Ouvre une session du compte « visiteur » (gérant des seuls
// espaces demo-*). Le mot de passe est changé à chaque visite et n'est jamais envoyé au navigateur.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const rep = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });
const URL_ = Deno.env.get('SUPABASE_URL')!;
const admin = createClient(URL_, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const EMAIL = 'demo@sackoconcept.com';
const SECTEURS = ['hotel', 'ecole', 'clinique', 'immobilier', 'transport', 'beaute', 'nettoyage', 'commerce', 'rh'];
const motDePasse = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), (x) => x.toString(16).padStart(2, '0')).join('');

async function compteDemo(): Promise<string> {
  for (let page = 1; page < 20; page++) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const u = data.users.find((x) => x.email === EMAIL);
    if (u) return u.id;
    if (data.users.length < 200) break;
  }
  const { data, error } = await admin.auth.admin.createUser({ email: EMAIL, password: motDePasse(), email_confirm: true, user_metadata: { nom: 'Visiteur démo' } });
  if (error) throw error;
  return data.user.id;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return rep({ erreur: 'Méthode non autorisée' }, 405);
  try {
    const b = await req.json().catch(() => ({}));
    const secteur = SECTEURS.includes(String(b.secteur)) ? String(b.secteur) : 'commerce';
    const id = await compteDemo();
    await admin.rpc('ilano_demo_membres', { p_user: id });
    const pwd = motDePasse();
    const { error: e1 } = await admin.auth.admin.updateUserById(id, { password: pwd, email: EMAIL, email_confirm: true });
    if (e1) throw e1;
    const anon = createClient(URL_, Deno.env.get('SUPABASE_ANON_KEY')!, { auth: { persistSession: false } });
    const { data, error } = await anon.auth.signInWithPassword({ email: EMAIL, password: pwd });
    if (error || !data.session) throw error ?? new Error('session');
    const { data: es } = await admin.from('espaces').select('id').eq('slug', 'demo-' + secteur).maybeSingle();
    return rep({ access_token: data.session.access_token, refresh_token: data.session.refresh_token, espace_id: es?.id ?? null });
  } catch (e) {
    return rep({ erreur: 'Démo momentanément indisponible', detail: String((e as Error)?.message ?? e).slice(0, 200) }, 500);
  }
});
