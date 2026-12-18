import { STEPS, DISCLAIMER, VETTING } from './site';
export const INFO_PAGES = {
  'how-it-works': { title: 'How It Works', lede: 'From your first message to a thoughtful update, you stay involved.', sections: STEPS.map(s => ({ title: s.title, text: s.text })), },
  'trust-and-safety': { title: 'Trust and Safety', lede: 'Your family’s comfort, permission and privacy come first.', sections: [ {title: 'The right permission', text: DISCLAIMER}, { title: 'People you can trust', text: VETTING.join(' ') }, { title: 'Thoughtful updates', text: 'We agree the plan before acting, introduce the visitor, and share photos only with the necessary permission. Please do not send medical records, identity documents or sensitive details through the initial enquiry.' } ] },
  'faqs': { title: 'FAQs', lede: 'A few answers before you ask us to be there.', sections: [ {title:'Where do you work?',text:'We arrange support across all 47 counties in Kenya. We confirm availability for your location and timing before you commit.'}, {title:'Who is the service for?',text:'Kenyans living, working or studying abroad who need a trusted pair of hands back home.'}, {title:'How much does it cost?',text:'Every request is different. Share the service, location, timing and any budget you have in mind. We reply within 24 hours and prepare a personalised quotation after confirming the details. There are no fixed prices displayed on this website.'}, {title:'Can I arrange regular visits?',text:'Yes. Tell us whether you need a one-off visit or ongoing support, and we will agree the schedule with you.'}, {title:'Can you visit my child at school?',text:'With parental authorisation and the school’s permission. We follow visiting rules and never take a child off school grounds.'}, {title:'Do you offer emergency or medical care?',text:DISCLAIMER}, {title:'What happens after I send a request?',text:'Once your request is saved, you receive a reference number. Our team reviews it, follows up by your chosen contact method and agrees a plan and personalised quotation with you.'} ] },
  'packages-and-quotations': { title: 'Packages and Quotations', lede: 'Support shaped around your family, not a fixed price list.', sections: [ {title:'One-off support',text:'For a visit, delivery, property check or a moment that matters. Tell us what you need, where and when.'}, {title:'Ongoing support',text:'For regular family check-ins, property visits or practical errands. We agree the frequency and scope with you.'}, {title:'Your personalised quotation',text:'Send an enquiry or chat on WhatsApp. We review your needs, confirm local availability and permissions, then share a written quotation. You can ask questions or request changes before accepting. No service is confirmed simply by submitting the form.'} ] },
} as const;
export const FORM_COPY = {
 steps:['Contact details','Service requirements','Final review'],
 next:'Continue', back:'Back', send:'Send request', sending:'Sending…',
 consent:'I confirm I have the right to make this request, and agree that Roots & Runs may use these details to arrange it and reply to me.',
 success:'Thank you. Your request is with us.', failure:'Your request was not saved. Your details are still here; please try again, or contact us directly.',
 review:'Please check your details before sending. You can go back to make changes.',
};
export const STAFF_COPY = {
 title:'Staff dashboard', lede:'Private enquiry management and website content.',
 signedOut:'Sign in with an authorised staff account to manage enquiries. Administrator account creation has been skipped until a confirmed email is supplied.',
 denied:'No administrator access is assigned to this account.',
};
export const PRIVACY_SETUP = {
 title:'Storage, access and retention',
 text:'Website form enquiries are stored in Lovable Cloud in a private requests table. Public visitors cannot read them. Authorised administrators can review and manage them through the staff dashboard. The client is the intended owner of the website and service accounts; account access and handover still require confirmation. The enquiry retention period has not yet been confirmed, so no automatic deletion schedule has been enabled. Contact us to request access, correction or deletion.',
};

export const FORM_FIELDS = [
 {key:'fullName', label:'Your name',step:0}, {key:'country', label:'Country you live in',step:0}, {key:'email', label:'Email',step:0}, {key:'whatsapp', label:'WhatsApp number (with country code)',step:0},
 {key:'whoToVisit', label:'Who should we visit, or what needs doing?',step:1}, {key:'location', label:'Location in Kenya',step:1}, {key:'service', label:'Service needed',step:1}, {key:'timing', label:'Preferred timing',step:1}, {key:'budget', label:'Budget (optional)',step:1}, {key:'details', label:'Anything else we should know (optional)',step:1},
] as const;

export const STAFF_UI = {
  signIn: 'Sign in with Google', signInFailed: 'Sign-in did not complete. Please try again.', signOut: 'Sign out', signedInAs: 'Signed in as',
  loading: 'Loading…', loadFailed: 'This could not be loaded. Please refresh and try again.',
  tabs: { enquiries: 'Enquiries', content: 'Website content' },
  allStatuses: 'All statuses', filter: 'Show', none: 'No enquiries here yet.', more: 'Show more', of: 'of', test: 'Test',
  statuses: { new: 'New', assigned: 'Assigned', 'following-up': 'Following up', quoted: 'Quoted', closed: 'Closed' },
  decisions: { pending: 'Pending', accepted: 'Accepted', declined: 'Declined' },
  fields: { status: 'Status', assigned: 'Assigned to', followUp: 'Follow-up notes', quotation: 'Quotation', decision: 'Client decision', email: 'Email', whatsapp: 'WhatsApp', replyBy: 'Reply by', country: 'Country', who: 'Who or what', location: 'Location in Kenya', timing: 'Preferred timing', budget: 'Budget', details: 'Details', received: 'Received' },
  save: 'Save', saving: 'Saving…', saved: 'Saved.', saveFailed: 'Not saved. Please try again.',
  content: {
    newItem: 'New item', startFrom: 'Start from an existing page', choose: 'Choose…', kind: 'Type', service: 'Service', blog: 'Blog post',
    slug: 'Web address name', slugHint: 'Lowercase words joined by hyphens. Using the name of an existing page replaces its wording.',
    title: 'Title', summary: 'Short summary', body: 'Main text (leave a blank line between paragraphs)',
    image: 'Photo link', imageHint: 'Leave empty to keep the current photograph. Use only real, source-verified photographs.',
    imageAlt: 'Photo description', source: 'Photo source', published: 'Published on the website', draft: 'Draft', live: 'Published',
    edit: 'Edit', remove: 'Delete', confirmRemove: 'Delete this item? The page returns to its original wording.', none: 'No edited content yet.', cancel: 'Cancel',
  },
} as const;
