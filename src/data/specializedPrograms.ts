export type SpecializedLabelVariant = "best-seller" | "bundle-save" | "free-gift";

export interface SpecializedLabel {
  text: string;
  variant: SpecializedLabelVariant;
}

export interface SpecializedProgramData {
  slug: string;
  title: string;
  ageRange: string;
  price: string;
  reviewsCount: number;
  rating: number;
  labels: SpecializedLabel[];
  image: string;
  altText: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  includedLabel?: string;
  includedItems?: string[];
  /**
   * Configure the live checkout URL here when payment integration is ready.
   * Leave empty ("") while checkout is pending so users are never routed to an incorrect destination.
   */
  checkoutUrl: string;
  keyHighlights: string[];
  whoItIsFor: string[];
  faqs: { question: string; answer: string }[];
}

export const SPECIALIZED_PROGRAMS: SpecializedProgramData[] = [
  {
    slug: "little-baby-sleep-program",
    title: "Little Baby: Sleep Program",
    ageRange: "4–16 Weeks",
    price: "Rs. 21,900 PKR",
    reviewsCount: 181,
    rating: 5,
    labels: [],
    image: "/images/specialized-little-baby.png",
    altText: "Little Baby: Sleep Program — baby in mustard romper resting on cream blanket",
    tagline:
      "Calm, responsive sleep foundations tailored to the rapidly changing 4–16 week window.",
    shortDescription:
      "Support early circadian rhythm development, gentle settling, and realistic daytime rhythms during the first four months.",
    overview:
      "The 4 to 16 week stage brings rapid biological shifts as newborn sleep matures into early day-night rhythms. Little Baby: Sleep Program gives parents calm, practical guidance for reading sleepy cues, shaping comfortable sleep environments, and supporting longer stretches of rest without rigid schedules or pressure.",
    checkoutUrl: "",
    keyHighlights: [
      "Understanding newborn-to-infant sleep biology between weeks 4 and 16.",
      "Supporting early circadian cues with light, feeding, and calm wind-down routines.",
      "Reading sleepy and overtired signals before fussiness escalates.",
      "Safe sleep environment essentials aligned with current pediatric guidance.",
      "Gentle, responsive soothing frameworks that adapt to your baby's temperament.",
      "Practical nap rhythm expectations and flexible daily flow strategies.",
    ],
    whoItIsFor: [
      "Parents of babies aged 4 to 16 weeks navigating unpredictable naps and evening fussiness.",
      "Families wanting gentle, responsive sleep education without strict clock-based schedules.",
      "Expecting or new parents preparing ahead for the transition out of the earliest newborn weeks.",
    ],
    faqs: [
      {
        question: "Is this program suitable if my baby is still waking frequently to feed?",
        answer:
          "Yes. Night waking for feeding is biologically expected between 4 and 16 weeks. This program works alongside responsive feeding while helping families build sustainable rest rhythms.",
      },
      {
        question: "Does this involve leaving a young baby to cry?",
        answer:
          "No. The program focuses on responsive settling, soothing strategies, environmental adjustments, and realistic developmental expectations appropriate for 4–16 week babies.",
      },
    ],
  },
  {
    slug: "big-baby-sleep-program",
    title: "Big Baby: Sleep Program",
    ageRange: "4–8 Months",
    price: "Rs. 21,900 PKR",
    reviewsCount: 111,
    rating: 5,
    labels: [{ text: "FREE GIFT", variant: "free-gift" }],
    image: "/images/specialized-big-baby.png",
    altText: "Big Baby: Sleep Program — baby in soft blue onesie on textured cream rug with wooden toys",
    tagline:
      "Steady, practical guidance through the 4-month sleep maturation, nap transitions, and rolling milestones.",
    shortDescription:
      "Navigate sleep cycle maturation, nap consolidation, and changing night needs with clarity from 4 to 8 months.",
    overview:
      "Between 4 and 8 months, infant sleep architecture shifts toward adult-like cycles while motor milestones, separation awareness, and feeding transitions reshape daily rest. Big Baby: Sleep Program walks you through structuring age-appropriate wake windows, consolidating naps gently, and responding calmly to night wakings.",
    checkoutUrl: "",
    keyHighlights: [
      "Navigating the 4-month sleep maturation shift with steady, calm routines.",
      "Structuring flexible wake windows and nap transitions (3 naps to 2 naps).",
      "Supporting babies through rolling, sitting, and early separation awareness.",
      "Balancing solids introduction, milk feeds, and overnight rest.",
      "Step-by-step gentle settling options tailored to your family's comfort level.",
      "Includes complimentary bonus guide included with the program (FREE GIFT).",
    ],
    whoItIsFor: [
      "Parents of babies aged 4 to 8 months experiencing frequent night wakings or short naps.",
      "Families navigating the transition from 4 naps down to 3 or 2 predictable naps.",
      "Caregivers wanting clear, step-by-step support through developmental sleep disruptions.",
    ],
    faqs: [
      {
        question: "What if my baby only takes 30-minute catnaps right now?",
        answer:
          "Short naps are common around 4–5 months as sleep cycles mature. The program explains why they happen and offers practical strategies for timing, environment, and nap lengthening.",
      },
      {
        question: "What is included with the Free Gift label?",
        answer:
          "The Big Baby: Sleep Program includes a complimentary companion sleep guide alongside the core 4–8 month curriculum.",
      },
    ],
  },
  {
    slug: "sleep-bundle-deal",
    title: "Sleep Bundle: Deal",
    ageRange: "0–5 Years",
    price: "Rs. 54,500 PKR",
    reviewsCount: 127,
    rating: 5,
    labels: [
      { text: "BEST SELLER", variant: "best-seller" },
      { text: "BUNDLE & SAVE", variant: "bundle-save" },
    ],
    image: "/images/specialized-sleep-bundle.png",
    altText: "Sleep Bundle: Deal — sleep program bundle collage covering babies and children 0–5 years",
    tagline:
      "Every stage-based sleep program plus dedicated guides for twins, second children, and family travel.",
    shortDescription:
      "Our complete 0–5 year sleep collection uniting nine specialized programs and family transition guides.",
    overview:
      "Sleep needs evolve continuously from the earliest newborn days through preschool years—and life circumstances like travel, welcoming a second child, or raising twins bring their own realities. The Sleep Bundle: Deal brings together all nine specialized sleep components from 0 to 5 years in one cohesive, value-packed collection.",
    includedLabel: "All 9 Included Components",
    includedItems: [
      "0–4 Weeks",
      "4–16 Weeks",
      "4–8 Months",
      "9–12 Months",
      "1–2 Years",
      "2–5 Years",
      "Twins",
      "Second Child",
      "Family Travel",
    ],
    checkoutUrl: "",
    keyHighlights: [
      "Continuous age-by-stage coverage from 0–4 Weeks all the way through 2–5 Years.",
      "Dedicated Twins module for synchronizing feeds, naps, and shared nursery setups.",
      "Second Child guide for balancing toddler routines alongside a new baby's sleep.",
      "Family Travel playbook for time zones, unfamiliar spaces, and disrupted schedules.",
      "Significant savings compared to purchasing individual age programs separately.",
    ],
    whoItIsFor: [
      "Parents seeking one complete sleep reference from birth through age 5.",
      "Growing families expecting a second child or preparing for life with twins.",
      "Families who travel frequently and want adaptable sleep strategies on the go.",
    ],
    faqs: [
      {
        question: "Do I get access to all nine components immediately?",
        answer:
          "Yes. The Sleep Bundle: Deal includes all six age-stage modules (0–4 Weeks through 2–5 Years) plus the Twins, Second Child, and Family Travel guides.",
      },
      {
        question: "Is this helpful if my child is already past the newborn stage?",
        answer:
          "Yes. You can jump straight into your child's current age bracket and still rely on upcoming stages, travel guidance, and sibling transition modules.",
      },
    ],
  },
  {
    slug: "toddler-bundle-deal",
    title: "Toddler Bundle: Deal",
    ageRange: "1–5 Years",
    price: "Rs. 36,300 PKR",
    reviewsCount: 31,
    rating: 5,
    labels: [{ text: "BUNDLE & SAVE", variant: "bundle-save" }],
    image: "/images/specialized-toddler-bundle.png",
    altText: "Toddler Bundle: Deal — laptop, mobile guides, Rest Assured book, and Save 20% + free book badge",
    tagline:
      "Four coordinated programs covering toddler sleep, preschool rest, everyday parenting, and potty training.",
    shortDescription:
      "A four-course early years bundle supporting sleep, emotional guidance, boundaries, and toilet learning from 1 to 5 years.",
    overview:
      "The toddler and preschool years introduce big developmental leaps: bedtime stalling, big feelings, boundary testing, and transitioning out of diapers. Toddler Bundle: Deal pairs four complementary courses—Toddler Sleep, Pre-School Sleep, Parenting Toddlers, and Potty Training—so every daily transition supports the rest.",
    includedLabel: "All 4 Included Products",
    includedItems: [
      "Toddler Sleep Course",
      "Pre-School Sleep Course",
      "Parenting Toddlers Course",
      "Potty Training Course",
    ],
    checkoutUrl: "",
    keyHighlights: [
      "Toddler Sleep Course: nap drops, crib-to-bed readiness, and calm bedtime boundaries.",
      "Pre-School Sleep Course: soothing fears, early waking, and big-kid routines.",
      "Parenting Toddlers Course: respectful communication, co-regulation, and daily cooperation.",
      "Potty Training Course: readiness signs, calm daytime transitions, and overnight confidence.",
      "Bundled value designed specifically for families navigating ages 1 through 5.",
    ],
    whoItIsFor: [
      "Parents of children aged 1 to 5 years facing bedtime resistance, big feelings, or transition milestones.",
      "Families preparing to move out of a crib or begin calm, pressure-free potty training.",
      "Caregivers wanting aligned guidance across sleep, daily parenting, and toilet learning.",
    ],
    faqs: [
      {
        question: "Are all four courses included in the Toddler Bundle: Deal?",
        answer:
          "Yes. The bundle includes the Toddler Sleep Course, Pre-School Sleep Course, Parenting Toddlers Course, and Potty Training Course.",
      },
      {
        question: "Can I start with one course and save the others for later?",
        answer:
          "Yes. Each of the four included courses is self-paced so you can start with your family's top priority today and return to the remaining courses as your child grows.",
      },
    ],
  },
];

export function getSpecializedProgramBySlug(
  slug: string
): SpecializedProgramData | undefined {
  return SPECIALIZED_PROGRAMS.find((program) => program.slug === slug);
}
