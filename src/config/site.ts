export const SITE = {
  phone: { display: "917-412-2007", href: "tel:+19174122007" },
  email: { display: "info@aarconstructioncorp.com", href: "mailto:info@aarconstructioncorp.com" },
  officeEmails: [
    { display: "arodriguez@aarconstructioncorp.com", href: "mailto:arodriguez@aarconstructioncorp.com" },
    { display: "egarcia@aarconstructioncorp.com", href: "mailto:egarcia@aarconstructioncorp.com" },
  ],
  hours: "Mon–Fri, 9:00 AM – 5:00 PM",
  offices: [
    {
      label: "Westchester",
      lines: ["14 Harwood Ct, Ste 415", "Scarsdale, NY 10583"],
      maps: "https://www.google.com/maps/search/?api=1&query=14+Harwood+Ct+Ste+415+Scarsdale+NY+10583",
    },
    {
      label: "NYC",
      lines: ["217 Haven Ave, Basement Unit 2", "New York, NY 10033"],
      maps: "https://www.google.com/maps/search/?api=1&query=217+Haven+Ave+New+York+NY+10033",
    },
  ],
  social: [
    { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/aarconstruction/" },
    { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/people/AAR-Construction/61552599519801/" },
    { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/aar-construction/" },
    { name: "Google", icon: "google", href: "https://google.com/maps/place//data=!4m3!3m2!1s0x65f319565d6d9ff3:0x6a8795ead39d9dd3!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2" },
  ],
  memberships: [
    { name: "AIA Member", logo: "aia-member.svg", href: "https://www.aia.org" },
    { name: "Society of American Registered Architects (SARA)", logo: "sara", href: "https://www.sara-national.org" },
    { name: "Eastchester-Tuckahoe Chamber of Commerce", logo: "eastchester-tuckahoe-chamber.png", href: "https://www.etcoc.com" },
    { name: "EPA Lead-Safe Certified Firm NAT-F230915-2", logo: "epa-lead-safe", href: "https://www.epa.gov/lead/renovation-repair-and-painting-rrp-program-consumers" },
    { name: "Manhattan Chamber of Commerce", logo: "manhattan-chamber", href: "https://www.manhattancc.org" },
  ],
  audienceLinks: {
    Residential: "/residential",
    Commercial: "/commercial",
    Professionals: "/professionals",
  },
} as const;
