# Ruts to Real — Owner Content & Media Guide

This website is organized so that you can update photography, logos, text, contact information, and blog articles without redesigning any page layouts.

## 1. Replacing Logos, Photos, Contact Info & Social Links
Open `/src/content/siteConfig.ts`:
- **Header & Footer Logos**: Update `SITE_CONFIG.media.headerLogo` and `SITE_CONFIG.media.footerLogo` to point to your uploaded image inside `/public/assets/...`.
- **Founder Portrait & Page Photography**: Update `SITE_CONFIG.media.founderPortrait` and any hero/service image path in `SITE_CONFIG.media`.
- **Contact & WhatsApp**: Update `SITE_CONFIG.contact.email`, `whatsappDisplay`, and `whatsappNumber`.
- **Facebook / Social Media URLs**: Update `SITE_CONFIG.social.facebookUrl` (and set `facebookConfigured: true` once verified).

## 2. Updating Page Copy, Services, FAQs & Legal Documents
- **Home, About, Coaching Services, REAL Framework, FAQ, Book A Session, Contact**: Edit `/src/content/coachingContent.ts`.
- **Terms & Conditions (29 sections) and Privacy Policy (21 sections)**: Edit `/src/content/legalContent.ts`.

## 3. Managing Blog Articles (Resources & Reflections)
You have two ways to manage articles:
1. **Live Admin (`/admin`)**:
   - Click **Admin** in the website footer (or visit `/admin`) and sign in with your administrator password (set via `ADMIN_PASSCODE` in Secrets or first-time setup).
   - Create new reflections, edit titles/subtitles/categories/images/excerpts/body content, assign up to 3 **Featured** reflections, toggle **Published / Draft**, or delete articles.
   - You can also view and update the status of Contact Form inquiries (`new`, `reviewed`, `responded`) directly in **Admin**.
2. **Initial Starter Reflections**:
   - The three initial featured reflections (`Not Every Red Flag Is Loud.`, `Don't Believe Words. Watch the Effort.`, `Check on the Strong Ones, Too.`) include an explicit notice marking any extended draft body copy beyond the supplied introductions so you can review and approve them from `/admin`.
