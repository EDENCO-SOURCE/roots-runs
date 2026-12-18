import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent, type ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';
import { STAFF_COPY, STAFF_UI as T } from '@/content/feedback';
import { SERVICES } from '@/content/site';
import { POSTS } from '@/content/blog';

type Enquiry = Database['public']['Tables']['support_requests']['Row'];
type Content = Database['public']['Tables']['site_content']['Row'];
const STATUSES = ['new', 'assigned', 'following-up', 'quoted', 'closed'] as const;
const DECISIONS = ['pending', 'accepted', 'declined'] as const;
const PAGE = 25;
const label = (map: Record<string, string>, key: string) => map[key] ?? key;

export const Route = createFileRoute('/_authenticated/staff')({
  validateSearch: (s: Record<string, unknown>): { tab?: 'content' } => (s['tab'] === 'content' ? { tab: 'content' } : {}),
  head: () => ({
    meta: [
      { title: 'Staff dashboard — Roots & Runs' },
      { name: 'description', content: STAFF_COPY.lede },
      { property: 'og:title', content: 'Staff dashboard — Roots & Runs' },
      { property: 'og:description', content: STAFF_COPY.lede },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex, nofollow' },
    ],
  }),
  component: StaffPage,
});

function StaffPage() {
  const { userId, email } = Route.useRouteContext();
  const { tab } = Route.useSearch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // The database enforces access on every read and write; this only decides what to show.
  const admin = useQuery({
    queryKey: ['staff', 'admin', userId],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('has_role', { _user_id: userId, _role: 'admin' });
      if (error) throw error;
      return data === true;
    },
  });

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: '/auth', replace: true });
  }

  const tabClass = (active: boolean) =>
    `border-b-2 pb-2 text-sm font-medium uppercase tracking-widest ${active ? 'border-forest text-forest' : 'border-transparent text-muted-foreground'}`;

  return (
    <>
      <section className="bg-sand px-5 pb-10 pt-36 text-forest md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
          <div className="min-w-0">
            <h1 className="text-4xl font-medium md:text-5xl">{STAFF_COPY.title}</h1>
            <p className="mt-3 truncate text-sm">{T.signedInAs} {email}</p>
          </div>
          <button type="button" className="btn btn-line-dark shrink-0" onClick={() => void signOut()}>{T.signOut}</button>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-12">
        {admin.isPending ? <p>{T.loading}</p> : admin.isError ? <p role="alert">{T.loadFailed}</p> : !admin.data ? <p>{STAFF_COPY.denied}</p> : (
          <>
            <nav className="mb-10 flex gap-8 border-b border-forest/20">
              <Link to="/staff" className={tabClass(tab !== 'content')}>{T.tabs.enquiries}</Link>
              <Link to="/staff" search={{ tab: 'content' }} className={tabClass(tab === 'content')}>{T.tabs.content}</Link>
            </nav>
            {tab === 'content' ? <ContentManager /> : <Enquiries />}
          </>
        )}
      </section>
    </>
  );
}

function Field({ label: text, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm text-muted-foreground">{text}{children}</label>;
}

function Enquiries() {
  const [status, setStatus] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const list = useQuery({
    queryKey: ['staff', 'enquiries', status, limit],
    queryFn: async () => {
      let query = supabase.from('support_requests').select('*', { count: 'exact' });
      if (status) query = query.eq('status', status);
      const { data, error, count } = await query.order('created_at', { ascending: false }).order('id').range(0, limit - 1);
      if (error) throw error;
      return { rows: data ?? [], count: count ?? 0 };
    },
    placeholderData: (previous) => previous,
  });

  return (
    <div>
      <div className="mb-6 max-w-xs">
        <Field label={T.filter}>
          <select className="field" value={status} onChange={(e) => { setStatus(e.target.value); setLimit(PAGE); }}>
            <option value="">{T.allStatuses}</option>
            {STATUSES.map((s) => <option key={s} value={s}>{T.statuses[s]}</option>)}
          </select>
        </Field>
      </div>
      {list.isPending ? <p>{T.loading}</p> : list.isError ? <p role="alert">{T.loadFailed}</p> : list.data.rows.length === 0 ? <p>{T.none}</p> : (
        <>
          <ul className="border-t border-forest/20">
            {list.data.rows.map((row) => <EnquiryRow key={row.id} row={row} />)}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">{list.data.rows.length} {T.of} {list.data.count}</p>
          {list.data.rows.length < list.data.count && (
            <button type="button" className="btn btn-line-dark mt-4" onClick={() => setLimit((n) => n + PAGE)}>{T.more}</button>
          )}
        </>
      )}
    </div>
  );
}

function EnquiryRow({ row }: { row: Enquiry }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    status: row.status, decision: row.decision, assigned_to: row.assigned_to ?? '', follow_up: row.follow_up ?? '', quotation: row.quotation ?? '',
  });
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('support_requests').update({
        status: form.status, decision: form.decision,
        assigned_to: form.assigned_to.trim() || null, follow_up: form.follow_up.trim() || null, quotation: form.quotation.trim() || null,
      }).eq('id', row.id);
      if (error) throw error;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['staff', 'enquiries'] }),
  });
  const facts: [string, string | null][] = [
    [T.fields.received, new Date(row.created_at).toLocaleString()], [T.fields.email, row.email], [T.fields.whatsapp, row.whatsapp],
    [T.fields.replyBy, row.reply_by], [T.fields.country, row.country], [T.fields.who, row.who_to_visit], [T.fields.location, row.location_in_kenya],
    [T.fields.timing, row.preferred_timing], [T.fields.budget, row.budget], [T.fields.details, row.details],
  ];

  return (
    <li className="border-b border-forest/20">
      <details>
        <summary className="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] gap-4 py-4">
          <span className="min-w-0">
            <span className="block truncate font-medium text-forest">{row.full_name} — {row.service}</span>
            <span className="block truncate text-sm text-muted-foreground">{row.reference} · {new Date(row.created_at).toLocaleDateString()}{row.is_test ? ` · ${T.test}` : ''}</span>
          </span>
          <span className="shrink-0 text-sm font-medium uppercase tracking-widest text-forest">{label(T.statuses, row.status)}</span>
        </summary>
        <div className="grid gap-10 pb-8 md:grid-cols-2">
          <dl className="space-y-3 text-sm">
            {facts.filter(([, value]) => value).map(([name, value]) => (
              <div key={name}><dt className="text-muted-foreground">{name}</dt><dd className="whitespace-pre-wrap break-words text-forest">{value}</dd></div>
            ))}
          </dl>
          <form className="space-y-5" onSubmit={(e: FormEvent) => { e.preventDefault(); save.mutate(); }}>
            <Field label={T.fields.status}>
              <select className="field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                {STATUSES.map((s) => <option key={s} value={s}>{T.statuses[s]}</option>)}
              </select>
            </Field>
            <Field label={T.fields.assigned}><input className="field" maxLength={120} value={form.assigned_to} onChange={(e) => setForm({ ...form, assigned_to: e.target.value })} /></Field>
            <Field label={T.fields.followUp}><textarea className="field" rows={3} maxLength={4000} value={form.follow_up} onChange={(e) => setForm({ ...form, follow_up: e.target.value })} /></Field>
            <Field label={T.fields.quotation}><textarea className="field" rows={3} maxLength={4000} value={form.quotation} onChange={(e) => setForm({ ...form, quotation: e.target.value })} /></Field>
            <Field label={T.fields.decision}>
              <select className="field" value={form.decision} onChange={(e) => setForm({ ...form, decision: e.target.value })}>
                {DECISIONS.map((d) => <option key={d} value={d}>{T.decisions[d]}</option>)}
              </select>
            </Field>
            <button type="submit" className="btn btn-forest" disabled={save.isPending}>{save.isPending ? T.saving : T.save}</button>
            {save.isSuccess && <p role="status" className="text-sm text-forest">{T.saved}</p>}
            {save.isError && <p role="alert" className="text-sm text-destructive">{T.saveFailed}</p>}
          </form>
        </div>
      </details>
    </li>
  );
}

type Draft = { id: string | null; kind: string; slug: string; title: string; summary: string; body: string; image: string; image_alt: string; photo_source: string; published: boolean };
const EMPTY: Draft = { id: null, kind: 'service', slug: '', title: '', summary: '', body: '', image: '', image_alt: '', photo_source: '', published: false };
const blockText = (block: object) => { const value = (block as { text?: unknown }).text; return typeof value === 'string' ? value : ''; };
const EXISTING: Draft[] = [
  ...SERVICES.map((s) => ({ ...EMPTY, kind: 'service', slug: s.slug, title: s.title, summary: s.summary, body: (s.intro ?? []).join('\n\n') })),
  ...POSTS.map((p) => ({ ...EMPTY, kind: 'blog', slug: p.slug, title: p.title, summary: p.excerpt, body: p.blocks.map(blockText).filter(Boolean).join('\n\n') })),
];

function ContentManager() {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Draft | null>(null);
  const list = useQuery({
    queryKey: ['staff', 'content'],
    queryFn: async () => {
      const { data, error } = await supabase.from('site_content').select('*').order('kind').order('title').order('id').limit(200);
      if (error) throw error;
      return data ?? [];
    },
  });
  const refresh = () => Promise.all([['staff', 'content'], ['services'], ['posts']].map((queryKey) => queryClient.invalidateQueries({ queryKey })));
  const save = useMutation({
    mutationFn: async (d: Draft) => {
      const values = {
        kind: d.kind, slug: d.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), title: d.title.trim(), summary: d.summary.trim(),
        body: d.body.trim(), image: d.image.trim(), image_alt: d.image_alt.trim(), photo_source: d.photo_source.trim(), published: d.published,
      };
      const { error } = d.id
        ? await supabase.from('site_content').update(values).eq('id', d.id)
        : await supabase.from('site_content').upsert(values, { onConflict: 'kind,slug' });
      if (error) throw error;
    },
    onSuccess: async () => { await refresh(); setDraft(null); },
  });
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('site_content').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: refresh,
  });
  const edit = (row: Content) => { save.reset(); setDraft({ id: row.id, kind: row.kind, slug: row.slug, title: row.title, summary: row.summary, body: row.body, image: row.image, image_alt: row.image_alt, photo_source: row.photo_source, published: row.published }); };
  const C = T.content;

  if (draft) {
    const set = (patch: Partial<Draft>) => setDraft({ ...draft, ...patch });
    return (
      <form className="max-w-3xl space-y-5" onSubmit={(e: FormEvent) => { e.preventDefault(); save.mutate(draft); }}>
        {!draft.id && (
          <Field label={C.startFrom}>
            <select className="field" value="" onChange={(e) => { const found = EXISTING.find((x) => `${x.kind}:${x.slug}` === e.target.value); if (found) setDraft(found); }}>
              <option value="">{C.choose}</option>
              {EXISTING.map((x) => <option key={`${x.kind}:${x.slug}`} value={`${x.kind}:${x.slug}`}>{x.kind === 'blog' ? C.blog : C.service}: {x.title}</option>)}
            </select>
          </Field>
        )}
        <Field label={C.kind}>
          <select className="field" value={draft.kind} onChange={(e) => set({ kind: e.target.value })}>
            <option value="service">{C.service}</option>
            <option value="blog">{C.blog}</option>
          </select>
        </Field>
        <Field label={C.title}><input className="field" required maxLength={160} value={draft.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        <Field label={C.slug}><input className="field" required maxLength={120} value={draft.slug} onChange={(e) => set({ slug: e.target.value })} /></Field>
        <p className="text-sm text-muted-foreground">{C.slugHint}</p>
        <Field label={C.summary}><textarea className="field" required rows={2} maxLength={400} value={draft.summary} onChange={(e) => set({ summary: e.target.value })} /></Field>
        <Field label={C.body}><textarea className="field" rows={12} maxLength={20000} value={draft.body} onChange={(e) => set({ body: e.target.value })} /></Field>
        <Field label={C.image}><input className="field" type="url" maxLength={500} value={draft.image} onChange={(e) => set({ image: e.target.value })} /></Field>
        <p className="text-sm text-muted-foreground">{C.imageHint}</p>
        <Field label={C.imageAlt}><input className="field" maxLength={200} value={draft.image_alt} onChange={(e) => set({ image_alt: e.target.value })} /></Field>
        <Field label={C.source}><input className="field" maxLength={300} value={draft.photo_source} onChange={(e) => set({ photo_source: e.target.value })} /></Field>
        <label className="flex items-center gap-3 text-forest">
          <input type="checkbox" checked={draft.published} onChange={(e) => set({ published: e.target.checked })} />
          {C.published}
        </label>
        <div className="flex flex-wrap gap-4">
          <button type="submit" className="btn btn-forest" disabled={save.isPending}>{save.isPending ? T.saving : T.save}</button>
          <button type="button" className="btn btn-line-dark" onClick={() => setDraft(null)}>{C.cancel}</button>
        </div>
        {save.isError && <p role="alert" className="text-sm text-destructive">{T.saveFailed}</p>}
      </form>
    );
  }

  return (
    <div>
      <button type="button" className="btn btn-forest mb-8" onClick={() => { save.reset(); setDraft(EMPTY); }}>{C.newItem}</button>
      {list.isPending ? <p>{T.loading}</p> : list.isError ? <p role="alert">{T.loadFailed}</p> : list.data.length === 0 ? <p>{C.none}</p> : (
        <ul className="border-t border-forest/20">
          {list.data.map((row) => (
            <li key={row.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-forest/20 py-4">
              <span className="min-w-0">
                <span className="block truncate font-medium text-forest">{row.title}</span>
                <span className="block truncate text-sm text-muted-foreground">{row.kind === 'blog' ? C.blog : C.service} · {row.published ? C.live : C.draft}</span>
              </span>
              <span className="flex shrink-0 gap-4 text-sm font-medium text-forest">
                <button type="button" className="underline" onClick={() => edit(row)}>{C.edit}</button>
                <button type="button" className="underline" disabled={remove.isPending} onClick={() => { if (window.confirm(C.confirmRemove)) remove.mutate(row.id); }}>{C.remove}</button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {remove.isError && <p role="alert" className="mt-4 text-sm text-destructive">{T.saveFailed}</p>}
    </div>
  );
}
