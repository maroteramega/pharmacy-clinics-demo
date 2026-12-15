/* Contact details for the site. Values stay null until the pharmacy sends them:
   {phone:'', whatsapp:'', facebook:'', address:'', mapUrl:''}
   Nothing is guessed here: an empty value renders as a quiet "coming soon" row. */
window.SITE_CONTACT = window.SITE_CONTACT || {
  phone: null,
  whatsapp: null,
  facebook: null,
  address: null,
  mapUrl: null
};
