# AAR Construction: Contact page assets + styles

From Figma **XD-AAR Construction Corp → "Alt Layout look 1 FINAL (Dec 16)"**
- Contact / Desktop 1440 (alt): node `325:1554`
- Contact / Mobile 390 (alt): node `325:1739`

## What's in this kit

There are no new photos on this page. The only image slot is a placeholder ("[Tall photo: AAR on site]"). So this kit is mainly:
- `styles/theme.css`: **replace** your current one. It adds `.detail-row`, `.field`, `.field-label`, `.field-input`, `.field-error` and `.faq-row`.
- `reference/`: full-page renders of desktop and mobile.
- The same logos and icons as before.

## Big change from the earlier plan

Figma now has **one "Send an inquiry" form** for everyone, instead of separate Bid and Estimate tabs. Buttons on other pages were set to link to `/contact#estimate` or `/contact#bid`. The form section should accept both of those hashes (and `#inquiry`) and scroll to the form. The prompt handles this.

## Things to confirm with AAR (found in Figma)

1. **Westchester office suite number:** Figma says **"14 Harwood Ct, Ste 415"**. AAR's current website says **Suite 145**. One of them is a typo.
2. **Office emails:** Figma lists arodriguez@ and egarcia@aarconstructioncorp.com. Your Dec 4 notes say AAR only has info@. Check these inboxes exist before publishing them.
3. **NYC address:** "217 Haven Ave, Basement Unit 2, New York, NY 10033". Earlier notes had a different home office (75 Fort Washington Ave), so confirm this is the one to show publicly.
4. **Where the form sends:** your notes say every inquiry goes to info@. Your Dec 18 domain notes say not to use Cloudflare Email Routing, because it would replace the Google Workspace MX records. Send through a mail API (e.g. Resend, Postmark) or Gmail instead.
5. **Spam protection** isn't drawn in this design. The prompt adds an invisible Cloudflare Turnstile and a hidden honeypot field.
6. **Error states aren't designed.** The theme uses a red (#b42318) for error messages and invalid fields. Adjust it if you like.
7. The footer's "Request a bid" link is off here too (same question as Commercial and About).

## Page copy

**Left panel (navy):** label "CONTACT" · **Let's talk about your project.** · "Tell us more and someone from our team will get back to you shortly."

| Label | Value |
|---|---|
| PHONE | 917-412-2007 |
| GENERAL | info@aarconstructioncorp.com |
| OFFICE | arodriguez@aarconstructioncorp.com, egarcia@aarconstructioncorp.com |
| HOURS | Monday – Friday, 9:00 AM – 5:00 PM |
| WESTCHESTER | 14 Harwood Ct, Ste 415, Scarsdale, NY 10583 |
| NYC | 217 Haven Ave, Basement Unit 2, New York, NY 10033 |

Then a photo placeholder "[Tall photo: AAR on site]" (448×420 desktop, 310×260 mobile).

**Form:** **Send an inquiry** · "One form for homeowners and professionals. Fields marked * are required."

| Field | Required | Placeholder | Desktop layout |
|---|---|---|---|
| Name | * | Your name | half (with Company) |
| Company / firm | optional | Firm or company name | half |
| Email | * | you@email.com | half (with Phone) |
| Phone | * | (000) 000-0000 | half |
| Project address | * | Street, city | full |
| Project type | * | Residential or commercial ▾ (select) | half (with Timeline) |
| Timeline | optional | When would you like to start? | half |
| Drawings | optional | Attach PDF or DWG + (file upload) | full |
| Message | * | Tell us about your project and your vision | full, 96px tall |

Button "Send inquiry →" (yellow) + note "Someone from our team will get back to you shortly." On mobile every field is full width and the note sits under the button.

**FAQ:** label "FAQ" · **Questions before you reach out?** · "Still not sure? Call 917-412-2007 or email info@aarconstructioncorp.com."
1. **Are estimates free?** Yes. Homeowner estimates are free. Send the inquiry form or call, and Armando will set up a walkthrough.
2. **Do you need drawings to get an estimate?** For sizeable projects, yes: anything beyond a cosmetic interior or exterior renovation. This will save us time and will minimize confusion in the planning phase.
3. **Do you work in co-ops and condos?** Yes. Board approvals, alteration agreements and building rules are part of the plan from day one.
4. **Do you work with my architect or designer?** Yes. All of our large scale work is built using the guidance of registered architects and professional designers, no matter the firm.
5. **Where do you work?** New York City, Westchester, Yonkers, and the greater Hudson Valley.
6. **How soon can you start?** Once drawings are prepared and estimates are agreed upon, DOB filing starts right away while we await permits. We start working immediately to align our schedule with yours.

## Layout numbers

- Contact section: bg paper, padding 112/120/128 desktop (48/20/64 mobile). Two columns 560 + 560 with an 80 gap. Mobile stacks them, 56 apart.
- Navy panel: padding 56 (32/20 mobile), gap 24. Title Archivo SemiBold 56/1.05 −2% (38 mobile). Intro 19/1.5 navy-200.
- Form column: gap 28. Title 32/1.05 −2% (26 mobile). Two-column rows have a 32 gap.
- FAQ: white, padding 112 (64 mobile). Intro column 400 + 80 gap + questions 720. Question titles 20/26 SemiBold (18/24 mobile), answers 17/27 ink-muted (16/25 mobile).
