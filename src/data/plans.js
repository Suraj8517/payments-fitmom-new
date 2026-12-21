
import prenatal from "../assets/prenatal.png";
import postnatal from "../assets/postnatal.png";
import pro from "../assets/pro.png";
import tone from "../assets/tone.png";
import elite from "../assets/elite.png";

import prenatalmob from "../assets/mobile/prenatal.png";
import postnatalmob from "../assets/mobile/postnatal.png";
import promob from "../assets/mobile/pro.png";
import tonemob from "../assets/mobile/tone.png";
import elitemob from "../assets/mobile/elite.png";

// Shared call descriptions
const CALLS =
  "Input call + induction call + 3 review calls with nutrition experts (1st month)";

const FIT =
  "Induction call + post-plan call + 2 review calls with fitness experts (1st month)";

export const defaultPlans = [
  {
    icon: "Heart",
    name: "Pregnancy Nutrition & Fitness",
    mobimg: prenatalmob,
    img: prenatal,
    group: "Weight management",
    tag: "Blossom",
    bg: "#ff9d1a",
    for: "Expecting mothers",
    stat: ["36+", "live group prenatal workout sessions"],

    ShortFeatures: [
      "Stay active and support your changing body with pregnancy-safe fitness routines.",
      "Receive personalised nutrition guidance to support your nutritional needs throughout pregnancy.",
      "Prepare for childbirth with expert-led antenatal and childbirth education sessions.",
      "Learn relaxation, breathing and mindful techniques to feel more prepared for labour and delivery.",
      "Be part of an empowering pregnancy community with expert-led webinars, events and ongoing guidance.",
    ],

    features: [
      CALLS,
      FIT,
      "Customised diet plan with periodic revisions",
      "36+ live group prenatal workout sessions",
      "Diet & fitness review calls, twice monthly",
      "Meal plate review and progress follow-up on WhatsApp",
      "Access to recipe vault",
    ],

    payLinks: {
      "6": "https://your-payment-link-6",
      "9": "https://your-payment-link-9",
      "12": "https://your-payment-link-12",
    },
  },

  {
    icon: "Activity",
    name: "Postpartum Recovery & Fitness",
    mobimg: postnatalmob,
    img: postnatal,
    group: "Weight management",
    tag: "Queen",
    bg: "#f2d64b",
    for: "New mothers, incl. diastasis recti",
    stat: ["41+", "live group postnatal & DR workout sessions"],

    ShortFeatures: [
      "Rebuild your strength and fitness with a postpartum recovery plan suited to your body's healing journey.",
      "Work on core recovery, abdominal strength and pelvic floor function with guided exercises.",
      "Get personalised nutrition support to nourish yourself through postpartum recovery and motherhood.",
      "Access lactation guidance and expert support to navigate your breastfeeding journey.",
      "Rediscover your strength, confidence and well-being while balancing the demands of motherhood.",
    ],

    features: [
      CALLS,
      FIT,
      "Customised diet plan with periodic revisions",
      "41+ live group postnatal & DR workout sessions",
      "Diet & fitness review calls, twice monthly",
      "Meal plate review and progress follow-up on WhatsApp",
      "Monthly revisions to diet plan",
      "Access to recipe vault",
    ],

    payLinks: {
      "6": "https://your-payment-link-6",
      "9": "https://your-payment-link-9",
      "12": "https://your-payment-link-12",
    },
  },

  {
    icon: "User",
    name: "Weight Management & Fitness",
    mobimg: promob,
    img: pro,
    group: "Weight management",
    tag: "Pro",
    bg: "#fde98a",
    for: "Healthy adults",
    stat: ["23+", "live group workout sessions"],

    ShortFeatures: [
      "Get a personalised wellness approach designed around your specific health conditions and concerns.",
      "Follow targeted nutrition plans that address your individual health and lifestyle requirements.",
      "Receive expert guidance to work towards better metabolic health and long-term health improvements.",
      "Access guided fitness sessions that complement your health goals and physical capabilities.",
      "Take a more informed and structured approach towards managing your health and improving your quality of life.",
    ],

    features: [
      CALLS,
      "Customised diet plan with periodic revisions",
      "23+ live group workout sessions",
      "Diet review calls, twice monthly",
      "Daily meal plate review and progress follow-up on WhatsApp",
      "Access to recipe vault",
    ],

    payLinks: {
      "6": "https://your-payment-link-6",
      "9": "https://your-payment-link-9",
      "12": "https://your-payment-link-12",
    },
  },

  {
    icon: "Stethoscope",
    name: "Weight Management & Health Support",
    mobimg: elitemob,
    img: elite,
    group: "Weight management",
    tag: "Elite",
    bg: "#d9c7b0",
    for: "Managing a medical condition",
    stat: ["41+", "live group workout sessions"],

    ShortFeatures: [
      "Achieve sustainable weight loss or weight gain with a personalised approach designed around your body and goals.",
      "Get expert guidance to manage hormonal concerns, metabolic health and lifestyle-related conditions.",
      "Experience personalised nutrition plans and fitness sessions tailored to your health requirements.",
      "Work towards meaningful health improvements with continuous guidance, progress tracking and expert support.",
      "Build healthier habits, improve your fitness and feel more confident in your everyday life.",
    ],

    features: [
      CALLS,
      FIT,
      "Customised diet & workout plan with periodic revisions",
      "41+ live group workout sessions",
      "Diet & fitness review calls, twice monthly",
      "Daily meal plate review and progress follow-up on WhatsApp",
      "Access to recipe vault",
    ],

    payLinks: {
      "6": "https://your-payment-link-6",
      "9": "https://your-payment-link-9",
      "12": "https://your-payment-link-12",
    },
  },

  {
    icon: "Dumbbell",
    name: "Strength & Body Toning",
    mobimg: tonemob,
    img: tone,
    group: "Body toning",
    tag: "Tone Up",
    bg: "#14110d",
    dark: true,
    for: "Building strength & shape",
    stat: ["1:1", "video consultations with your coach"],

    ShortFeatures: [
      "Focus on fat loss, inch loss and body composition with a structured transformation approach.",
      "Experience advanced fitness sessions designed to challenge your strength, stamina and endurance.",
      "Follow personalised workout routines that help you progress towards your body transformation goals.",
      "Get pre- and post-workout nutrition guidance to support energy, performance and recovery.",
      "Track your progress beyond weight and celebrate visible improvements in strength, fitness and body measurements.",
    ],

    features: [
      "Smart nutrition guidance",
      "Exclusive 1:1 video consultations",
      "Expert-guided fitness training",
      "Progress monitoring",
    ],

    payLinks: {
      "6": "https://your-payment-link-6",
      "9": "https://your-payment-link-9",
      "12": "https://your-payment-link-12",
    },
  },
];
