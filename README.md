# Bonita Beauty Clinic — Demo Site

- **Business:** بونيتا لطب وتجميل البشرة (Bonita Beauty Clinic)
- **Category:** skin care clinic
- **pitch_type:** site
- **Locale:** ar (Amman, Jordan) — Arabic-first, full RTL
- **Build date:** 2026-07-07
- **Demo URL:** https://aro-software.github.io/demo-bonita-beauty-clinic/

## Design thesis
"Porcelain Radiance." Aesthetic-skincare demos default to either clinical blue-and-white or
a childish blush pink; Bonita gets neither. The direction is a warm porcelain-ivory ground with
deep aubergine-plum ink and a single dusty rose-gold accent — mature, trust-driven, and unmistakably
its own. The signature is a soft radial *glow* behind the hero wordmark, evoking نضارة (skin
luminosity) without a literal photo. Typography is a deliberately non-default Arabic pairing —
**Reem Kufi** (elegant geometric kufi) for the wordmark and headings, **IBM Plex Sans Arabic** for
clean, medical-modern body text. Fully mobile-first (designed at 375px up), tasteful transform/opacity
motion (hero entrance, IntersectionObserver scroll-reveal, condensing sticky header, gentle gallery
parallax + zoom), all gated behind `prefers-reduced-motion`. A persistent WhatsApp book-appointment
CTA (احجزي موعدك → wa.me/962799021175) is always one tap away.

## Files
- `index.html` — single-page site (hero · about · services · gallery · hours+map · contact)
- `styles.css` — full art direction, responsive, RTL, reduced-motion
- `script.js` — header condense, scroll-reveal, hero entrance, gallery parallax, smooth-scroll
- `assets/photo-1…5.jpg` — verified local photos from the business's Google listing

## Notes
- WhatsApp CTA → https://wa.me/962799021175 (business number, book-appointment channel)
- Map iframe + "الاتجاهات / Directions" → business Google Maps listing
- Logotype is generated typographically (no logo file supplied)
- Footer credit: **Demo by ARO Solutions** · صُمّم بواسطة ARO Solutions (https://www.aro.solutions)
- Static, no backend, no trackers. Built for the ARO Solutions outreach pipeline.
