# Website content database

Lives in the "CRM" Supabase project (org "stepstones inoffice"), migration `website_content_admin`.

- Tables: `website_team`, `website_testimonials`, `website_stats` (public read of visible rows; writes only when `cr_is_admin()` is true, i.e. a CRM admin/super_admin profile).
- Storage bucket: `website-media` (public read, admin-only write, 3 MB, webp/jpeg/png).
- Admin UI: https://stepstones.in/admin (sign in with a CRM admin account).
- The site falls back to the built-in content in `src/data.ts` if the database can't be reached.
