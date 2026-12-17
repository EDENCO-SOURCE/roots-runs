import { createFileRoute } from '@tanstack/react-router';
import { InfoPage } from '@/components/site/InfoPage';
import { INFO_PAGES } from '@/content/feedback';
export const Route=createFileRoute('/faqs')({
 head:()=>({meta:[{title:INFO_PAGES['faqs'].title+' — Roots & Runs'},{name:'description',content:INFO_PAGES['faqs'].lede},{property:'og:title',content:INFO_PAGES['faqs'].title},{property:'og:description',content:INFO_PAGES['faqs'].lede},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:()=> <InfoPage id="faqs"/>,
});
