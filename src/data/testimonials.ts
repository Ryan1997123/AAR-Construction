export interface Testimonial {
  firm: string;
  quote?: string;
  reviewer: string;
}

export const testimonials: Testimonial[] = [
  {
    firm: "Escaladas Associates",
    quote: "Amazing contractor I've had the pleasure of dealing with many times as an architect throughout different projects. Armando and his team are very well educated and knowledgeable of many architectural/structural concepts. They are highly recommended !!!",
    reviewer: "Emilio Escaladas · Google review",
  },
  {
    firm: "ARCNOMA",
    quote: "Armando and his team are a pleasure to work with! We are always looking for contractors with attention to detail to collaborate with and we're very glad to have connected with Armando!",
    reviewer: "Chris Mancia · Google review",
  },
  {
    firm: "OAMS Architectural Design PLLC",
    reviewer: "Ozmar Martinez · Google review",
  },
  {
    firm: "The Carine & Cate Team · Compass",
    quote: "I would like to recommend AAR Construction to all who need assistance with renovations, expansions, or simply an refresh of a home. They are polite, clean and professional. They carry all licenses and insurance needed.",
    reviewer: "Carine Nowak · Google review",
  },
  {
    firm: "Link NY Realty",
    quote: "An amazing contraction company. Great team, amazing work ethics, friendly, and hard working people. They have done renovation in our house and I recommend them to others as well. Everyone is happy with their services. You should definitely consider them in you are doing renovation interior and exterior.",
    reviewer: "Valon Nikci · Google review",
  },
  {
    firm: "D.C. Ranieri Insurance Agency",
    quote: "Very responsive and listens to your concerns. Work is excellent",
    reviewer: "Paul Ranieri · Google review",
  },
];
