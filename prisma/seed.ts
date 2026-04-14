import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash(
    process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!",
    12
  );

  await prisma.user.upsert({
    where: { email: "admin@amkdriving.com.au" },
    update: {},
    create: {
      email: "admin@amkdriving.com.au",
      passwordHash,
      role: "ADMIN",
    },
  });

  const packages = [
    {
      title: "Starter Lesson",
      duration: "1 hour",
      price: "$100",
      description: "Single lesson, ideal for beginners",
      badge: null,
      order: 1,
    },
    {
      title: "Extended Lesson",
      duration: "1.5 hours",
      price: "$150",
      description: "More practice time on the road",
      badge: null,
      order: 2,
    },
    {
      title: "VORT Ready",
      duration: "2 hours + VORT same day",
      price: "$600",
      description:
        "Lesson plus VORT test booking included — our most comprehensive prep",
      badge: "Most Popular",
      order: 3,
    },
    {
      title: "Intensive Course",
      duration: "Custom",
      price: "Contact Us",
      description: "Full course for overseas licence holders",
      badge: null,
      order: 4,
    },
    {
      title: "Learner's Package",
      duration: "5 × 1 hour",
      price: "$450",
      description: "Bulk discount bundle for structured progress",
      badge: null,
      order: 5,
    },
    {
      title: "Refresher Course",
      duration: "1 hour",
      price: "$100",
      description: "For licensed drivers returning to the road",
      badge: null,
      order: 6,
    },
  ];

  await prisma.package.deleteMany();
  await prisma.package.createMany({ data: packages });

  await prisma.review.deleteMany();
  await prisma.review.createMany({
    data: [
      {
        name: "Sarah M.",
        suburb: "Kilkenny",
        rating: 5,
        comment:
          "Clear, calm instruction — passed my VORT first go. Highly recommend AMK in Kilkenny.",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "James T.",
        suburb: "Prospect",
        rating: 5,
        comment:
          "Flexible times around work. The instructor explained SA road rules really well.",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "Priya K.",
        suburb: "Mile End",
        rating: 5,
        comment:
          "Patient with nervous beginners. Car was spotless and easy to drive.",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "Liam R.",
        suburb: "Woodville",
        rating: 5,
        comment:
          "Great value learner package. I felt ready for my test weeks ahead of schedule.",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "Emma C.",
        suburb: "Hindmarsh",
        rating: 4,
        comment:
          "Professional and on time. Would have liked one more mock route, but overall excellent.",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "Chen W.",
        suburb: "Bowden",
        rating: 5,
        comment:
          "Helped me convert my overseas experience into SA confidence. Explained roundabouts perfectly.",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "Olivia P.",
        suburb: "Croydon",
        rating: 5,
        comment:
          "Booking was easy and reminders were helpful. Passed with confidence!",
        isApproved: true,
        isVisible: true,
      },
      {
        name: "Noah B.",
        suburb: "Findon",
        rating: 5,
        comment:
          "Manual lessons were brilliant — clutch control finally clicked. Thanks AMK!",
        isApproved: true,
        isVisible: true,
      },
    ],
  });

  await prisma.tip.deleteMany();
  const tips = [
    {
      title: "Top 10 Tips for Your First Driving Lesson",
      slug: "top-10-tips-first-driving-lesson",
      excerpt:
        "Set yourself up for success with preparation, mindset, and what to expect on day one.",
      readTime: "6 min read",
      heroImage: "/images/tips/lesson-1.jpg",
      content: articleHtml(`
        <h2>1. Get your sleep</h2>
        <p>Arrive rested so you can absorb new skills without fatigue.</p>
        <h2>2. Wear practical shoes</h2>
        <p>Flat, thin-soled shoes help you feel the pedals.</p>
        <h2>3. Bring your learner permit</h2>
        <p>Your instructor will verify documents before you drive.</p>
        <h2>4. Ask questions</h2>
        <p>No question is too small — clarity builds confidence.</p>
        <h2>5. Expect a quiet area first</h2>
        <p>Most first lessons begin in low-traffic streets near Kilkenny.</p>
        <h2>6. Mirror checks matter</h2>
        <p>Head checks become habit with repetition — start early.</p>
        <h2>7. Smooth steering</h2>
        <p>Small adjustments beat big corrections.</p>
        <h2>8. Speed management</h2>
        <p>Stay within limits; focus on smooth acceleration and braking.</p>
        <h2>9. Stay calm</h2>
        <p>Mistakes are part of learning — your instructor is there to guide you.</p>
        <h2>10. Book your next lesson</h2>
        <p>Consistency accelerates progress — lock in your follow-up while motivation is high.</p>
      `),
    },
    {
      title: "How to Prepare for Your VORT Test in SA",
      slug: "prepare-vort-test-sa",
      excerpt:
        "Understand the Vehicle On Road Test format, common pitfalls, and how to practise effectively.",
      readTime: "8 min read",
      heroImage: "/images/tips/vort.jpg",
      content: articleHtml(`
        <h2>Know the test structure</h2>
        <p>The VORT assesses safe driving, observation, and rule compliance across varied road environments.</p>
        <h2>Mock routes</h2>
        <p>Practise routes similar to your testing area — including school zones and merge lanes.</p>
        <h2>Observation technique</h2>
        <p>Regular mirror and blind-spot checks should feel natural, not rushed.</p>
        <h2>Parking skills</h2>
        <p>Parallel and angle parking are common — rehearse until setup feels repeatable.</p>
        <h2>Speed & gaps</h2>
        <p>Choose safe gaps at intersections; avoid hesitating in dangerous positions.</p>
      `),
    },
    {
      title: "Understanding Road Rules in South Australia",
      slug: "road-rules-south-australia",
      excerpt:
        "A practical overview of SA priorities: speed limits, roundabouts, and giving way.",
      readTime: "7 min read",
      heroImage: "/images/tips/rules.jpg",
      content: articleHtml(`
        <h2>Speed limits</h2>
        <p>Always scan for signs; default urban limits apply where unsigned.</p>
        <h2>Roundabouts</h2>
        <p>Give way to vehicles already on the roundabout; indicate your exit.</p>
        <h2>Stop vs give way</h2>
        <p>A full stop means wheels stop rolling — practice at quiet intersections first.</p>
        <h2>School zones</h2>
        <p>Observe reduced limits during published times — they are strictly enforced.</p>
      `),
    },
    {
      title: "Automatic vs Manual — Which Should You Learn?",
      slug: "automatic-vs-manual",
      excerpt:
        "Weigh convenience, licence class, and long-term goals before you choose.",
      readTime: "5 min read",
      heroImage: "/images/tips/auto-manual.jpg",
      content: articleHtml(`
        <h2>Automatic</h2>
        <p>Easier to start; ideal if you mainly need urban commuting skills quickly.</p>
        <h2>Manual</h2>
        <p>Opens more vehicle options and can improve overall vehicle control over time.</p>
        <h2>Licence class</h2>
        <p>In SA, training choices affect what you are permitted to drive — confirm with official guidance.</p>
      `),
    },
    {
      title: "Parallel Parking Step-by-Step Guide",
      slug: "parallel-parking-guide",
      excerpt:
        "A calm, repeatable method to align, reverse, and straighten with minimal stress.",
      readTime: "6 min read",
      heroImage: "/images/tips/parking.jpg",
      content: articleHtml(`
        <h2>Choose a space</h2>
        <p>Pick a gap at least 1.5× your vehicle length when learning.</p>
        <h2>Position & signal</h2>
        <p>Align with the front vehicle, indicate, and check mirrors and blind spots.</p>
        <h2>Reverse with control</h2>
        <p>Use slow speed; steer toward the kerb as your rear clears the parked car ahead.</p>
        <h2>Straighten</h2>
        <p>Adjust forward if needed — small corrections beat over-steering.</p>
      `),
    },
  ];

  for (const t of tips) {
    await prisma.tip.create({ data: { ...t, isPublished: true } });
  }

  const settings: { key: string; value: string }[] = [
    { key: "business_phone", value: "+61 400 000 000" },
    { key: "business_email", value: "hello@amkdriving.com.au" },
    {
      key: "business_address",
      value: "Kilkenny, Adelaide, SA 5009, Australia",
    },
    { key: "operating_hours", value: "Mon–Sat: 7:00am – 7:00pm" },
    {
      key: "social_facebook",
      value: "https://www.facebook.com/amkdrivingschool",
    },
    {
      key: "social_instagram",
      value: "https://www.instagram.com/amkdrivingschool",
    },
    { key: "whatsapp_number", value: "61400000000" },
    { key: "review_count_display", value: "120+" },
    { key: "revenue_month_cents", value: "0" },
    { key: "google_maps_api_key", value: "" },
    { key: "stripe_placeholder_note", value: "Stripe keys can be added when you enable payments." },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }

  console.log("Seed complete. Admin: admin@amkdriving.com.au / ChangeMe123! (override with SEED_ADMIN_PASSWORD)");
}

function articleHtml(inner: string) {
  return `<article class="tip-article">${inner}</article>`;
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
