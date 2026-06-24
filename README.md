# Sổ Thuốc — public site

Static site (HTML + CSS). No build step. Deploy as-is to GitHub Pages, Cloudflare Pages, Netlify, or any static host.

## Pages

- `index.html` — landing (VN + EN)
- `privacy.html` — Privacy Policy (VN + EN)
- `terms.html` — Terms of Service (VN + EN)
- `support.html` — Support / FAQ (VN + EN)
- `styles.css` — shared
- `app-icon.png` — 1024×1024 source icon from `ios/DuocDien/Assets.xcassets/AppIcon.appiconset/`

## Locked metadata

- Owner: **Hoàng Tuấn**
- Contact: `hoangtuanictvn@gmail.com`
- Year: **2026**
- Effective date: **2026-06-23**
- Brand color: `#2D6A4F` (matches iOS `BrandPrimary`)

## Remaining placeholders

One slot left, on `index.html`:

- App Store link — fill post-launch

Grep before deploy:

```
grep -rn 'placeholder\|App Store link' .
```

## Deploy — GitHub Pages

1. New repo (public): `sothuoc-site` (or similar).
2. Copy all files (`index.html`, `privacy.html`, `terms.html`, `support.html`, `styles.css`, `app-icon.png`) to repo root.
3. `git push`.
4. Repo Settings → Pages → Source: `main` branch, `/ (root)`.
5. Wait ~1 minute. URL: `https://<user>.github.io/<repo>/`.
6. (Optional) custom domain — add `CNAME` file.

## URLs to register in App Store Connect

- Privacy Policy URL: `https://<host>/privacy.html`
- Marketing URL (optional): `https://<host>/`
- Support URL: `https://<host>/support.html`

Both Privacy + Support URLs MUST be live before submission.

## Local preview

```
cd outputs/DuocDien/site
python3 -m http.server 8765
open http://localhost:8765
```
