// Where the demo form also saves the request (servihostpv-crm-back, POST /public/leads).
// Set PUBLIC_CRM_LEADS_URL at build time, e.g. https://servihost-crm-api.<cuenta>.workers.dev/public/leads.
// Empty: the form only opens WhatsApp or email, as before.
export const CRM_LEADS_URL: string = import.meta.env.PUBLIC_CRM_LEADS_URL ?? '';
export const CRM_ENABLED = CRM_LEADS_URL !== '';
