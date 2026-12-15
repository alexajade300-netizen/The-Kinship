export const PAYMENT_PROCEDURE_HOOK = "[PAYMENT PROCEDURE: TO BE ATTACHED]";

export interface SpecializedProgramData {
  slug: string;
  title: string;
  ageRange: string;
  price: string;
  reviewsCount: number;
  rating: number;
  image: string;
  altText: string;
  promiseLine: string;
  realityAndReassurance: string[];
  kinshipPromise: string;
  learningOutcomes: string[];
  /**
   * Payment procedure attachment hook. Replace or wire live checkout action when ready.
   */
  paymentProcedure: string;
  checkoutUrl: string;
}

export const SPECIALIZED_PROGRAMS: SpecializedProgramData[] = [
  {
    slug: "little-baby-sleep-program",
    title: "Little Baby: Sleep Program",
    ageRange: "4–16 Weeks",
    price: "$37",
    reviewsCount: 181,
    rating: 4.9,
    image: "/images/specialized-little-baby.jpg",
    altText:
      "Little Baby: Sleep Program — Dr. Mason Blake's Blueprint Series course cover",
    promiseLine:
      "Help parents approach a settling attempt with a simple sequence: check needs and safety, choose one gentle response, observe for about five minutes, and reassess deliberately—without promising to stop every cry or produce longer overnight stretches.",
    realityAndReassurance: [
      "Feeling tense, exhausted, and uncertain during naps or bedtime when your baby fusses or cries, worrying that pausing means missing a need or ignoring your baby.",
      "Switching rapidly between rocking, shushing, patting, or picking up—or layering several soothing inputs at once—before seeing whether one response helps.",
      "Expecting immediate quiet or sleep, or judging a response by a single sound rather than observing changes in crying, body, and alertness.",
      "Needing clear guidance on when ordinary fussiness calls for contacting a health care provider and a safe pause plan when frustration rises.",
    ],
    kinshipPromise:
      "Help parents approach a settling attempt with a simple sequence: check needs and safety, choose one gentle response, observe for about five minutes, and reassess deliberately—without promising to stop every cry or produce longer overnight stretches.",
    learningOutcomes: [
      "Replace frantic method switching with a clear **Check, Choose, Observe, Reassess** sequence and quick reference card.",
      "Check common needs and visible discomfort (hunger cues, diaper, burping, tiredness, temperature, and clothing/finger/toe irritations) before choosing how to soothe.",
      "Select one gentle settling response at a time (such as soft talking, gentle touch, holding, rocking, a pacifier, or white noise) and distinguish awake soothing from safe sleep positioning.",
      "Observe shifts in crying, body tension, and alertness across an ~5-minute guide window without treating a timer as more important than safety.",
      "Know when to repeat or change a response, when to contact a health care provider, and how to safely place a baby on their back in a clear sleep space and take a break or ask for help when frustration rises.",
    ],
    paymentProcedure: PAYMENT_PROCEDURE_HOOK,
    checkoutUrl: "",
  },
  {
    slug: "big-baby-sleep-program",
    title: "Big Baby: Sleep Program (Ages 4 to 8 Months)",
    ageRange: "Ages 4–8 Months",
    price: "$57",
    reviewsCount: 111,
    rating: 4.8,
    image: "/images/specialized-big-baby.jpg",
    altText:
      "Big Baby: Sleep Program — Dr. Mason Blake's Blueprint Series course cover",
    promiseLine:
      "Within 14 days, complete your chosen four-step bedtime sequence on at least five nights in one seven-day period—focused on practicing a repeatable routine rather than guaranteeing sleep or smooth bedtimes every night.",
    realityAndReassurance: [
      "Caring for a larger baby (4–8 months) can make carrying, holding, lifting, settling, and switching positions more physically demanding while deciding what comes next with your hands full.",
      "Adding extra bedtime activities or keeping an activity like a bath when lifting, transfers, or supply gathering creates too much friction—or changing the order from night to night and wondering if you're missing a step.",
      "Having a routine go differently on tired or late evenings and feeling like one imperfect night means the routine failed.",
      "A routine does not have to be long or elaborate to work, and you can adjust a single troublesome step without discarding the parts that already work.",
    ],
    kinshipPromise:
      "Within 14 days, complete your chosen four-step bedtime sequence on at least five nights in one seven-day period—focused on practicing a repeatable routine rather than guaranteeing sleep or smooth bedtimes every night.",
    learningOutcomes: [
      "Pinpoint where bedtime stalls by recording the start cue, first stall, task/transition, friction source (physical effort, uncertainty, or household interruption), and one part that already works.",
      "Screen candidate activities with the **Four Step Fit Checklist** (bedtime cue, physical demand, supplies, sequence position, time fit, repeatability) and separate four chosen steps from optional extras.",
      "Set the repeatable step order, keep supplies within reach where each step begins, and use the **Core and Flex Rule** when bedtime runs late or needs a defined variation.",
      "Track nightly step completion, flexible forms, and interruptions across a 14-day practice window using the **Bedtime Friction and Practice Worksheet**.",
      "Apply **One Step Revision** after spotting a recurring mismatch—changing one step or its setup while keeping the surrounding three steps steady.",
    ],
    paymentProcedure: PAYMENT_PROCEDURE_HOOK,
    checkoutUrl: "",
  },
  {
    slug: "screen-time-digital-parenting",
    title: "Screen Time and Digital Parenting (Ages 2 to 12)",
    ageRange: "Ages 2–12",
    price: "$37",
    reviewsCount: 64,
    rating: 4.9,
    image: "/images/specialized-screen-time.jpg",
    altText:
      "Screen Time and Digital Parenting (Ages 2 to 12) — Dr. Mason Blake's Blueprint Series course cover",
    promiseLine:
      "Within 14 days, establish a written tablet-to-play routine for one recurring daily gap, with three accessible activity choices and a consistent response to protest or requests for your attention—without promising smooth transitions or immediate independent play.",
    realityAndReassurance: [
      "Recurring tablet requests at predictable seams in the day (like dinner preparation, chores, or trying to sit down), followed by protest, repeated asks, or your child looking to you to invent the next activity.",
      "Feeling guilty about wanting a break or feeling pressured to entertain and direct play constantly once the tablet goes away.",
      "Play materials that are out of sight, hard to reach or use independently, crowded into too many choices, or lacking a clear first step.",
      "Knowing that transitions won't always be protest-free or start play immediately, and that you can shape a repeatable routine without eliminating screens or taking over play.",
    ],
    kinshipPromise:
      "Within 14 days, establish a written tablet-to-play routine for one recurring daily gap, with three accessible activity choices and a consistent response to protest or requests for your attention—without promising smooth transitions or immediate independent play.",
    learningOutcomes: [
      "Observe when tablet requests happen in a recurring daily gap and how your child responds when the tablet is unavailable.",
      "State a clear tablet endpoint and rule in advance without promising constant entertainment.",
      "Set up three visible, reachable, age-appropriate play options (grouped for ages 2–3, 4–7, and 8–12 and tailored to the child's interests and abilities) and follow a consistent handoff order.",
      "Use a brief response that acknowledges disappointment, restates the limit, and points to prepared choices—while keeping your role contained when asked to play.",
      "Use the **Play Start Check** (*reach*, *choice*, *first step*) to adjust one feature at a time when play stalls, and refresh the routine over 14 days and as your child grows.",
    ],
    paymentProcedure: PAYMENT_PROCEDURE_HOOK,
    checkoutUrl: "",
  },
  {
    slug: "toddler-tantrums-positive-discipline",
    title: "Toddler Tantrums and Positive Discipline (Ages 1 to 5)",
    ageRange: "Ages 1–5",
    price: "$67",
    reviewsCount: 89,
    rating: 5.0,
    image: "/images/specialized-toddler-tantrums.jpg",
    altText:
      "Toddler Tantrums and Positive Discipline (Ages 1 to 5) — Dr. Mason Blake's Blueprint Series course cover",
    promiseLine:
      "Within 14 days, create a written plan for three agreed boundaries—each with a clear definition and a response prepared in advance—without promising that tantrums or crying will stop.",
    realityAndReassurance: [
      "Feeling pulled between holding a boundary and easing a child's distress during familiar transitions like ending screen time or leaving the playground, and worrying that holding a limit while a child cries is uncaring.",
      "Reversing a limit once crying starts, or relying on long explanations or memory during a meltdown—only to replay the moment afterward or feel unsure what the rule means next time.",
      "Vague limits or unclear exceptions that force in-the-moment guesswork, or confusion between safety responses, consequences, and boundary changes.",
      "Knowing that tantrums and crying may still happen even when you hold a steady, caring limit.",
    ],
    kinshipPromise:
      "Within 14 days, create a written plan for three agreed boundaries—each with a clear definition and a response prepared in advance—without promising that tantrums or crying will stop.",
    learningOutcomes: [
      "Spot reversal patterns by reviewing what happened *before*, *during*, and *after* difficult moments and selecting three priority boundaries.",
      "Define each boundary's observable limit and pre-agreed flexible edge (or \"None\") ahead of time on the **Three Boundary Decision Card**.",
      "Prepare brief, non-lecturing sentences that acknowledge your child's feeling while stating the limit clearly.",
      "Separate emotional acknowledgment and immediate physical safety actions from changing the agreed boundary or adding punishment.",
      "Use the **Before, During, and After Review Checklist** to clarify wording and resume the written agreement at the next ordinary opportunity without self-blame.",
    ],
    paymentProcedure: PAYMENT_PROCEDURE_HOOK,
    checkoutUrl: "",
  },
  {
    slug: "picky-eating-starting-solids",
    title: "Picky Eating and Starting Solids (6 Months to 5 Years)",
    ageRange: "6 Months–5 Years",
    price: "$37",
    reviewsCount: 52,
    rating: 4.8,
    image: "/images/specialized-picky-eating.jpg",
    altText:
      "Picky Eating and Starting Solids (6 Months to 5 Years) — Dr. Mason Blake's Blueprint Series course cover",
    promiseLine:
      "By the end of one planning session, have a written rotation of ten distinct daycare lunches—each pairing a familiar food with a learning food and checked against center rules—designed to make lunch selection more manageable without guaranteeing acceptance of every food or replacing age guidance or center instructions.",
    realityAndReassurance: [
      "Reaching for the same few lunch combinations on busy daycare mornings and worrying that a learning food will come home untouched.",
      "Struggling to tell whether two lunches are genuinely different when only their names, shapes, or containers change, or having a plan that takes too long to assemble before the morning clock runs out.",
      "Uncertainty about what a daycare center allows versus general nutrition guidance, or trying to apply a one-size-fits-all meal pattern across ages 6 months to 5 years.",
      "Treating an uneaten food as proof that the plan failed rather than neutral data for the next offer.",
    ],
    kinshipPromise:
      "By the end of one planning session, have a written rotation of ten distinct daycare lunches—each pairing a familiar food with a learning food and checked against center rules—designed to make lunch selection more manageable without guaranteeing acceptance of every food or replacing age guidance or center instructions.",
    learningOutcomes: [
      "Record a lunch snapshot of recurring lunches, familiar vs. returned foods, child age, center rules, packaging needs, and realistic morning assembly time.",
      "Separate age-related food guidance and CACFP reference standards from a daycare center's exact rules, sorting items into eligible, excluded, or uncertain.",
      "Pair a familiar anchor food with a low-pressure learning food across a 10-row lunch rotation and audit rows so changes in shape or container don't disguise repeats.",
      "Plan ingredients, advance vs. morning preparation tasks, and required containers ahead of time so mornings focus on assembly.",
      "Label returned foods as *eaten*, *explored*, or *left behind* to guide narrow adjustments (repeat, change pairing, or pause), and update affected rows cleanly when center rules change.",
    ],
    paymentProcedure: PAYMENT_PROCEDURE_HOOK,
    checkoutUrl: "",
  },
];

export function getSpecializedProgramBySlug(
  slug: string
): SpecializedProgramData | undefined {
  return SPECIALIZED_PROGRAMS.find((program) => program.slug === slug);
}
