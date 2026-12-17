import { createFileRoute } from '@tanstack/react-router';
import { InfoPage } from '@/components/site/InfoPage';
import { INFO_PAGES } from '@/content/feedback';
export const Route=createFileRoute('/how-it-works')({
 head:()=>({meta:[{title:INFO_PAGES['how-it-works'].title+' — Roots & Runs'},{name:'description',content:INFO_PAGES['how-it-works'].lede},{property:'og:title',content:INFO_PAGES['how-it-works'].title},{property:'og:description',content:INFO_PAGES['how-it-works'].lede},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:()=> <InfoPage id="how-it-works"/>,
});
