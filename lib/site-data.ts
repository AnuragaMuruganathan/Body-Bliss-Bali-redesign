export const navItems = [
  { id: "home", label: "Home" },
  { id: "philosophy", label: "Philosophy" },
  { id: "experiences", label: "Experiences" },
  { id: "community", label: "Community" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];
export type ImageName = "sup-sunrise" | "studio-apparatus" | "ocean-community";

export type Experience = {
  name: string;
  category: string;
  image: ImageName;
  alt: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    name: "Mat Pilates",
    category: "Mat practice · studio shown",
    image: "studio-apparatus",
    alt: "Body Bliss Bali studio with classical Pilates apparatus",
    description:
      "Build strength, control, precision, and flow through mindful mat practice.",
  },
  {
    name: "SUP Pilates",
    category: "On the ocean",
    image: "sup-sunrise",
    alt: "Sunrise stand-up paddleboard Pilates session in Bali",
    description:
      "Challenge your balance on a floating board surrounded by Bali’s sunrise.",
  },
  {
    name: "Retreats & Gatherings",
    category: "In community",
    image: "ocean-community",
    alt: "Body Bliss Bali community gathering in the ocean",
    description:
      "Meaningful workshops and retreats that bring Pilates, nature, and people together.",
  },
];

export const INSTAGRAM_URL =
  "https://www.instagram.com/bodyblissbali?igsh=bXc0aTVyNWE0Ynls";
export const FACEBOOK_URL =
  "https://www.facebook.com/share/1D82JxccSm/?mibextid=wwXIfr";

export function whatsappUrl(experience?: string) {
  const subject = experience ? `${experience}` : "Pilates sessions";
  const message = `Hello Body Bliss Bali, I'd like to enquire about ${subject}. Please share current schedules, pricing, and meeting details.`;

  return `https://wa.me/6281998455654?text=${encodeURIComponent(message)}`;
}
