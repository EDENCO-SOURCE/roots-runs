import { useLocation } from '@tanstack/react-router';
import { MessageCircle } from 'lucide-react';
import { SERVICES, whatsappLink } from '@/content/site';
export function WhatsAppButton() {
  const path = useLocation({select:s=>s.pathname});
  const service = SERVICES.find(s => path === `/services/${s.slug}`)?.title;
  // Contact has an inline link, so the floating control never covers its form.
  if (path === '/contact' || path === '/staff') return null;
  return <a href={whatsappLink(service)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="btn btn-forest fixed bottom-5 right-5 z-40 !p-4 shadow-lg"><MessageCircle className="!size-5"/><span className="hidden sm:inline">Chat on WhatsApp</span></a>;
}
