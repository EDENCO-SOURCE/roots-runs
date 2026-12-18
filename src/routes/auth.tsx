import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { STAFF_COPY, STAFF_UI } from '@/content/feedback';

export const Route = createFileRoute('/auth')({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ to: '/staff' });
  },
  head: () => ({
    meta: [
      { title: 'Staff sign in — Roots & Runs' },
      { name: 'description', content: STAFF_COPY.lede },
      { property: 'og:title', content: 'Staff sign in — Roots & Runs' },
      { property: 'og:description', content: STAFF_COPY.lede },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setBusy(true);
    setFailed(false);
    const result = await lovable.auth.signInWithOAuth('google', { redirect_uri: `${window.location.origin}/auth` });
    if ('redirected' in result && result.redirected) return;
    if ('error' in result && result.error) {
      setFailed(true);
      setBusy(false);
      return;
    }
    void navigate({ to: '/staff', replace: true });
  }

  return (
    <section className="bg-sand px-5 pb-24 pt-36 text-forest md:px-12">
      <div className="mx-auto max-w-xl">
        <h1 className="text-4xl font-medium md:text-5xl">{STAFF_COPY.title}</h1>
        <p className="mt-6 text-lg">{STAFF_COPY.signedOut}</p>
        <button type="button" className="btn btn-forest mt-10" disabled={busy} onClick={() => void signIn()}>
          {STAFF_UI.signIn}
        </button>
        {failed && <p role="alert" className="mt-4 text-sm text-destructive">{STAFF_UI.signInFailed}</p>}
      </div>
    </section>
  );
}
