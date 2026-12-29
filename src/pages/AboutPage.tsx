import { EstimateCta } from "@/components/EstimateCta";
import { PersonRow } from "@/components/PersonRow";
import { VideoHero } from "@/components/VideoHero";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Photo } from "@/components/motion/Photo";
import armandoPhoto from "@/AAR-Dec29-Update/src/assets/images/about-armando-rodriguez.jpg";
import armandoPhotoWebp from "@/AAR-Dec29-Update/src/assets/images/about-armando-rodriguez.webp";
import armandoPhotoMobile from "@/AAR-Dec29-Update/src/assets/images/about-armando-rodriguez-mobile.jpg";
import armandoPhotoMobileWebp from "@/AAR-Dec29-Update/src/assets/images/about-armando-rodriguez-mobile.webp";
import albertoPhoto from "@/assets/images/about-alberto-rodriguez.jpg";
import albertoPhotoWebp from "@/assets/images/about-alberto-rodriguez.webp";
import albertoPhotoMobile from "@/assets/images/about-alberto-rodriguez-mobile.jpg";
import albertoPhotoMobileWebp from "@/assets/images/about-alberto-rodriguez-mobile.webp";
import armandoJrPhoto from "@/assets/images/about-armando-rodriguez-jr.jpg";
import armandoJrPhotoWebp from "@/assets/images/about-armando-rodriguez-jr.webp";
import armandoJrPhotoMobile from "@/assets/images/about-armando-rodriguez-jr-mobile.jpg";
import armandoJrPhotoMobileWebp from "@/assets/images/about-armando-rodriguez-jr-mobile.webp";
import housePhoto from "@/assets/images/about/house-1360.jpg";
import housePhotoWebp from "@/assets/images/about/house-1360.webp";
import housePhotoMobileWebp from "@/assets/images/about/house-1000.webp";

const founders = [
  {
    name: "Armando Rodriguez",
    label: "Founder and CEO",
    alt: "Portrait of Armando Rodriguez",
    photo: armandoPhoto,
    photoWebp: armandoPhotoWebp,
    photoMobile: armandoPhotoMobile,
    photoMobileWebp: armandoPhotoMobileWebp,
    centered: true,
    bio: [
      "Armando understands firsthand the challenges of establishing oneself in a competitive industry. As a Mexican-American immigrant, he entered the construction industry with the ambition of building a better future for his family.",
      "What began with small construction projects gradually evolved into a successful business through years of persistence, dedication, and a willingness to learn from every challenge along the way. Rooted in family values, Armando's vision for AAR Construction extends beyond business success.",
      "He strives to leave a lasting impression on his clients through the care, craftsmanship, and attention to detail reflected in every project. Today, Armando continues to approach construction with the same drive that founded his business early on.",
    ],
  },
  {
    name: "Alberto Rodriguez",
    label: "Founder and CEO",
    alt: "Portrait of Alberto Rodriguez",
    photo: albertoPhoto,
    photoWebp: albertoPhotoWebp,
    photoMobile: albertoPhotoMobile,
    photoMobileWebp: albertoPhotoMobileWebp,
    reverse: true,
    bio: [
      "Sharing a similar upbringing with his younger brother Armando, Alberto began his construction career at a young age after immigrating to the United States in search of the American Dream. Alberto shared the same ambition and perseverance that would ultimately shape AAR Construction into a successful business.",
      "Beginning his career as a subcontractor, he developed an extensive understanding of construction techniques while gaining firsthand insight into the managerial and operational responsibilities of the industry. Through these experiences, Alberto recognized business ownership as his path toward financial independence and long-term success.",
      "Today, he combines his years of hands-on construction experience with a composed and disciplined approach to leadership, playing an integral role in the management and continued growth of AAR Construction.",
    ],
  },
  {
    name: "Armando Rodriguez Jr.",
    label: "Senior Partner",
    alt: "Portrait of Armando Rodriguez Jr.",
    photo: armandoJrPhoto,
    photoWebp: armandoJrPhotoWebp,
    photoMobile: armandoJrPhotoMobile,
    photoMobileWebp: armandoJrPhotoMobileWebp,
    bio: [
      "Armando thrives in conversation. Whether discussing the intricate details of a client's upcoming project or exchanging ideas with professionals in architecture, engineering, and real estate, he is driven by intellectual curiosity and a genuine appreciation for the perspectives of others.",
      "As an architectural designer who develops projects from their initial conception, Armando brings a multidisciplinary perspective to construction, allowing him to better understand and relate to the creative, technical, and financial considerations of architects, engineers, and real estate professionals.",
      "His passion for learning translates directly into his approach to business, as he continuously seeks opportunities to improve and refine the company's practices.",
      "Having entered the construction industry in 2017 as an apprentice to his father, Armando developed a strong foundation of technical knowledge and hands-on experience, which he has since complemented with his architectural background.",
      "By bridging the relationship between design and construction, Armando places continuous learning, innovation, and meaningful professional relationships at the forefront of his approach to construction and the continued growth of AAR.",
    ],
  },
];

export function AboutPage() {
  return (
    <main className="about-page" id="main-content">
      <section className="about-video-section">
        <div className="container-site">
          <VideoHero
            src="/videos/about-hero-1080.mp4"
            mobileSrc="/videos/about-hero-720.mp4"
            poster="/videos/about-hero-cover.jpg"
            posterWebp="/videos/about-hero-cover.webp"
          />
        </div>
      </section>

      <section className="about-founders">
        <div className="container-site about-founders__content">
          <Reveal as="h1">About</Reveal>
          <h2 className="sr-only">Our founders</h2>
          {founders.map((founder) => (
            <PersonRow key={founder.name} {...founder} />
          ))}
          <figure className="about-team-photo">
            <ImageReveal className="image-reveal-fill">
              <picture>
                <source media="(max-width: 768px)" srcSet={housePhotoMobileWebp} type="image/webp" />
                <source media="(min-width: 769px)" srcSet={housePhotoWebp} type="image/webp" />
                <Photo
                  src={housePhoto}
                  alt="Yellow shingled home with a wraparound front porch and stone steps"
                  width="1120"
                  height="520"
                  loading="lazy"
                />
              </picture>
            </ImageReveal>
          </figure>
        </div>
      </section>

      <EstimateCta
        label="Get in touch"
        title="Let's talk about your project."
        button="Request an Estimate →"
        showCall={false}
      />
    </main>
  );
}
