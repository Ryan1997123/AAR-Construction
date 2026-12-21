# AAR Construction: About page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- About / Desktop 1440 (alt): node `325:1265`
- About / Mobile 390 (alt): node `325:1423`

## New in this kit

- `images/about-*`: photos of Alberto Rodriguez and Armando Rodriguez Jr., each with a desktop crop (400×520 shape) and a mobile crop (350×400 shape)
- `icons/play.svg`: play triangle for the video button
- `styles/theme.css`: **replace** your current one. It adds `.media-placeholder` and `.play-button`.

## Images

| File | Person | Shown at |
|---|---|---|
| `about-alberto-rodriguez` / `-mobile` | Alberto Rodriguez (the Figma layer says "Adalberto") | 400×520 desktop, 350×400 mobile |
| `about-armando-rodriguez-jr` / `-mobile` | Armando Rodriguez Jr. | 400×520 desktop, 350×400 mobile |

Use `<picture>` with the `-mobile` file below 768px.
Alberto's source photo is only 1060×957, so his desktop crop is 736×957. That's fine at 400×520 (1.8×).

## Still missing (placeholders in Figma)

1. **Hero video.** Armando is filming it. For now it's a navy box with a yellow play button and the caption "[Video caption TBD · filmed by Armando]". When the video arrives, decide where it's hosted: YouTube/Vimeo embed, or an MP4 in the repo / Cloudflare Stream. Keep the file small, a 1080p H.264 MP4 under about 15 MB, and use a poster frame.
2. **Photo of Armando Rodriguez (Sr.).** Sand placeholder box "[Photo: Armando Rodriguez]".
3. **Team photo.** Sand placeholder box "[Team photo · caption TBD]", 1200×560 desktop, 350×240 mobile.

## Things to confirm (found in Figma)

- **Armando and Alberto are both labelled "Founder and CEO".** Check whether one of them should have a different title.
- **The footer's "Request a bid" link is off on this page too.** Same question as Commercial. The prompt keeps it on.
- The "See our work →" link under each bio is hidden in Figma. Left out.
- The CTA has a hidden second button. Left out.

## Page copy

- **h2:** About
- **Armando Rodriguez** · label "FOUNDER AND CEO" · photo left on desktop:
  Armando understands firsthand the challenges of establishing oneself in a competitive industry. As a Mexican-American immigrant, he entered the construction industry with the ambition of building a better future for his family. What began with small construction projects gradually evolved into a successful business through years of persistence, dedication, and a willingness to learn from every challenge along the way. Rooted in family values, Armando's vision for AAR Construction extends beyond business success. He strives to leave a lasting impression on his clients through the care, craftsmanship, and attention to detail reflected in every project. Today, Armando continues to approach construction with the same drive that founded his business early on.
- **Alberto Rodriguez** · label "FOUNDER AND CEO" · photo right on desktop:
  Sharing a similar upbringing with his younger brother Armando, Alberto began his construction career at a young age after immigrating to the United States in search of the American Dream. Alberto shared the same ambition and perseverance that would ultimately shape AAR Construction into a successful business. Beginning his career as a subcontractor, he developed an extensive understanding of construction techniques while gaining firsthand insight into the managerial and operational responsibilities of the industry. Through these experiences, Alberto recognized business ownership as his path toward financial independence and long-term success. Today, he combines his years of hands-on construction experience with a composed and disciplined approach to leadership, playing an integral role in the management and continued growth of AAR Construction.
- **Armando Rodriguez Jr.** · label "SENIOR PARTNER" · photo left on desktop (3 paragraphs):
  Armando thrives in conversation. Whether discussing the intricate details of a client's upcoming project or exchanging ideas with professionals in architecture, engineering, and real estate, he is driven by intellectual curiosity and a genuine appreciation for the perspectives of others. As an architectural designer who develops projects from their initial conception, Armando brings a multidisciplinary perspective to construction, allowing him to better understand and relate to the creative, technical, and financial considerations of architects, engineers, and real estate professionals.

  His passion for learning translates directly into his approach to business, as he continuously seeks opportunities to improve and refine the company's practices. Having entered the construction industry in 2017 as an apprentice to his father, Armando developed a strong foundation of technical knowledge and hands-on experience, which he has since complemented with his architectural background.

  By bridging the relationship between design and construction, Armando places continuous learning, innovation, and meaningful professional relationships at the forefront of his approach to construction and the continued growth of AAR.
- **CTA** (navy, centered): label "GET IN TOUCH" · **Let's talk about your project.** · "Tell us more and someone from our team will get back to you shortly." · yellow button "Request an Estimate →". No call line.

Section padding and sizes are in `styles/tokens.json`.
