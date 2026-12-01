/** The pilot accepts an explicit test form endpoint. */
export const FORM_ENDPOINT =
  import.meta.env.PUBLIC_FORM_ENDPOINT || '/api/pilot-form-disabled';

export const TURNSTILE_SITE_KEY =
  import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';

export const SITE_SLUG = import.meta.env.PUBLIC_SITE_SLUG || 'rc-roofing-massic-pilot';
