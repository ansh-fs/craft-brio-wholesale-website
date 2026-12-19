# Craft Brio Wholesale Website

Build the multi-page B2B website for "Craft Brio", a brand of KB Handicraft, as specified in the attached plan and brand logo, with these exact requirements and corrections applied:

1. Brand & Design System:
- Match the attached logo with deep petrol teal (#165769) brand accents and header/footer styling.
- High-contrast gold buttons (#C5A059) with dark charcoal text (#1F2428) for all primary "Request a Quote" actions.
- Clean minimal aesthetic: white background, warm-grey section alternating backgrounds, Playfair Display headings, Inter body typography.
- Floating WhatsApp widget linking to +91 7017889947.

2. Catalogue Rules (Strict):
- Do NOT add any fake products, product names, categories, images, descriptions, sizes, MOQs, or prices.
- Build the Products page, category pages, and product detail template as clean, empty, ready-to-fill layouts showing neutral placeholder "Catalogue coming soon".
- Default "noindex, follow" on all /products routes while the catalogue is empty; dynamically remove noindex once products exist.

3. Database & Storage (Lovable Cloud):
- Products table: id, name (required), category (required), slug (unique), material (nullable), finish (nullable), size (nullable), moq (integer, nullable, no default), description (nullable), image_urls (text array), seo_title (nullable), seo_description (nullable), is_featured (boolean), is_active (boolean), created_at, updated_at.
- Enquiries table: id, name, company, country, email, phone, product_name, quantity, message, source_page, status ('new'), created_at.
- RLS: Block anonymous INSERT on enquiries directly. Only the backend service role or admins can read/write enquiries. Products are publicly readable (is_active = true) and admin writable.
- Storage bucket: 'product-images' for product photos.

4. Form Security & Email Notifications:
- Submit all enquiry forms through a secure server-side edge function ('submit-enquiry') that enforces:
  a) Honeypot check (hidden website field)
  b) Minimum submission time (bot check)
  c) Field length limits
  d) IP/session rate limiting
  e) Server-side database insertion
  f) Automated transactional email notification of quote enquiries to brassoraindustries@gmail.com using Lovable's built-in managed email.

5. Admin Catalogue & Image Import:
- Route /admin/catalogue-import protected by authentication (admin only, brassoraindustries@gmail.com). Disable public signup.
- Disallow /admin/* in robots.txt and exclude from sitemaps with noindex.
- Admin import tool:
  a) Upload Excel/CSV requiring only name and category.
  b) Batch upload product images to storage bucket.
  c) Image-to-row matching preview by filename before committing.

6. SEO, Pages & Indexing:
- Home title: "Craft Brio | Metal & Wire Home Décor Wholesale, Moradabad" (under 60 chars).
- Every page must have unique title (<60 chars) and meta description (<155 chars) starting with "Craft Brio".
- Semantic HTML across Home, About, Bulk & Export, and Contact.
- Dynamic sitemap.xml route and robots.txt. Include vercel.json rewrite if deployed to Vercel so /sitemap.xml serves the dynamic sitemap.
- JSON-LD schemas: LocalBusiness & Organization on Home (KB Handicraft, address, phone +91 7017889947, sameAs links), FAQPage on Bulk & Export, BreadcrumbList on inner pages.

7. Content & Placeholders:
- Do not invent claims, certifications, testimonials, client names, or export stats.
- Hide any section dependent on unprovided facts (GSTIN badge, export destinations, packaging specs, About story) until provided.
- Address & NAP in footer and contact: Craft Brio, Linepar, Surya Nagar, near Prathama Bank, Moradabad, Uttar Pradesh 244001, +91 7017889947.
- Footer must always state: "Craft Brio is a brand of KB Handicraft", adding GSTIN only when provided.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8493f34e-a6ff-414b-bc33-610e0fc2974b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
