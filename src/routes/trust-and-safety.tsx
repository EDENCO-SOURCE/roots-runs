import { createFileRoute } from '@tanstack/react-router';
import { InfoPage } from '@/components/site/InfoPage';
import { INFO_PAGES } from '@/content/feedback';
export const Route=createFileRoute('/trust-and-safety')({
 head:()=>({meta:[{title:INFO_PAGES['trust-and-safety'].title+' — Roots & Runs'},{name:'description',content:INFO_PAGES['trust-and-safety'].lede},{property:'og:title',content:INFO_PAGES['trust-and-safety'].title},{property:'og:description',content:INFO_PAGES['trust-and-safety'].lede},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:()=> <InfoPage id="trust-and-safety"/>,
});
