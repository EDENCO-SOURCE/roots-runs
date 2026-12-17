import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { servicesOptions } from '@/lib/content.functions';
import { PageHero } from '@/components/site/PageHero';
import { whatsappLink, DISCLAIMER } from '@/content/site';
export const Route = createFileRoute('/services_/$slug')({
 loader:async({params,context})=>{const services=await context.queryClient.ensureQueryData(servicesOptions());const service=services.find(s=>s.slug===params.slug);if(!service)throw notFound();return service;},
 head:({loaderData:s})=>({meta:[{title:s?`${s.title} — Roots & Runs`:'Service not found — Roots & Runs'},{name:'description',content:s?.summary??''},{property:'og:title',content:s?.title??'Roots & Runs'},{property:'og:description',content:s?.summary??''},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(s?.image?[{property:'og:image',content:s.image},{name:'twitter:image',content:s.image}]:[])]}),
 component:ServicePage,
 notFoundComponent:()=> <div className="px-5 py-40"><h1>Service not found</h1><Link to="/services">See our services</Link></div>,
 errorComponent:()=> <p className="px-5 py-40">This service could not be loaded. Please refresh to retry.</p>,
});
function ServicePage(){const s=Route.useLoaderData();return <><PageHero eyebrow={s.title} title={s.heading??s.title} lede={s.summary} image={s.image} imageAlt={s.imageAlt}/><section className="mx-auto max-w-4xl space-y-6 px-5 py-20 md:px-12">{s.intro?.map(p=><p key={p} className="text-lg leading-relaxed">{p}</p>)}{s.lists?.map(l=><div key={l.title}><h2 className="text-3xl text-forest">{l.title}</h2><ul className="mt-5 space-y-3">{l.items.map(i=><li key={i} className="border-b border-forest/15 pb-3">{i}</li>)}</ul></div>)}<p className="text-sm text-muted-foreground">{s.note??DISCLAIMER}</p><div className="flex flex-wrap gap-4"><Link to="/contact" search={{service:s.title}} className="btn btn-gold">Request a Service</Link><a href={whatsappLink(s.title)} target="_blank" rel="noreferrer" className="btn btn-forest">Chat on WhatsApp</a></div></section></>}
