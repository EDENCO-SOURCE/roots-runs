import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
import { SERVICES, type Service } from '@/content/site';
import { POSTS } from '@/content/blog';

export const readContent = createServerFn({method:'GET'}).inputValidator((d)=>z.object({kind:z.enum(['service','blog']),slug:z.string().optional()}).parse(d)).handler(async({data})=>{
  const key=process.env['SUPABASE_PUBLISHABLE_KEY']!;
  const client=createClient<Database>(process.env['SUPABASE_URL']!,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const headers=new Headers(init?.headers);if(headers.get('Authorization')===`Bearer ${key}` && key.startsWith('sb_'))headers.delete('Authorization');headers.set('apikey',key);return fetch(input,{...init,headers});}}});
  let query=client.from('site_content').select('slug,title,summary,body,image,image_alt,photo_source,created_at').eq('kind',data.kind).eq('published',true).order('created_at',{ascending:false}).order('id').limit(50);
  if(data.slug)query=query.eq('slug',data.slug);
  const {data:rows,error}=await query;
  if(error)throw new Error('Website content could not be loaded. Please try again.');
  return rows ?? [];
});
export const servicesOptions = () => ({queryKey:['services'],queryFn:async(): Promise<Service[]>=>{
  const rows=await readContent({data:{kind:'service'}}).catch(()=>[]);
  const updated=SERVICES.map(s=>{const row=rows.find(r=>r.slug===s.slug);return row?{...s,title:row.title,summary:row.summary,intro:row.body.split('\n\n').filter(Boolean),image:row.image||s.image,imageAlt:row.image_alt||s.imageAlt}:s;});
  return [...updated,...rows.filter(r=>!SERVICES.some(s=>s.slug===r.slug)).map(r=>({slug:r.slug,title:r.title,summary:r.summary,intro:r.body.split('\n\n').filter(Boolean),image:r.image,imageAlt:r.image_alt}))];
}});
export const postsOptions = () => ({queryKey:['posts'],queryFn:async()=>{
  const rows=await readContent({data:{kind:'blog'}}).catch(()=>[]);
  return [...POSTS.map(p=>{const r=rows.find(x=>x.slug===p.slug);return r?{...p,title:r.title,excerpt:r.summary,image:r.image||p.image,imageAlt:r.image_alt||p.imageAlt,blocks:r.body.split('\n\n').filter(Boolean).map(text=>({t:'p' as const,text}))}:p;}),...rows.filter(r=>!POSTS.some(p=>p.slug===r.slug)).map(r=>({slug:r.slug,title:r.title,excerpt:r.summary,image:r.image,imageAlt:r.image_alt,category:'From our team',minutes:Math.max(1,Math.ceil(r.body.split(/\s+/).length/200)),date:r.created_at.slice(0,10),blocks:r.body.split('\n\n').filter(Boolean).map(text=>({t:'p' as const,text})),cta:{text:'Let us be your hands back home.',label:'Request a Service'}}))];
}});
