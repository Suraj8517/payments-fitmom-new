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

// Edit these two shared lines to your real copy.
const CALLS = "Input call + induction call + 3 review calls with nutrition experts (1st month)";
const FIT = "Induction call + post-plan call + 2 review calls with fitness experts (1st month)";

// Prices are plain numbers (INR). The "Save %" badge is calculated from prices vs mrp.
// Replace the placeholder rating, reviews, prices and mrp with your real numbers.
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
    rating: 4.8,
    reviews: 35,
    prices: { "6": 2499, "9": 3499, "12": 4499 },
    mrp: { "6": 4199, "9": 5899, "12": 7499 },
    features: [
      CALLS,
      FIT,
      "Customised diet plan with periodic revisions",
      "36+ live group prenatal workout sessions",
      "Diet & fitness review calls, twice monthly",
      "Meal plate review and progress follow-up on WhatsApp",
      "Access to recipe vault",
    ],
    payLinks: { "6": "https://your-payment-link-6", "9": "https://your-payment-link-9", "12": "https://your-payment-link-12" },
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
    rating: 4.8,
    reviews: 28,
    prices: { "6": 2499, "9": 3499, "12": 4499 },
    mrp: { "6": 4199, "9": 5899, "12": 7499 },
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
    payLinks: { "6": "https://your-payment-link-6", "9": "https://your-payment-link-9", "12": "https://your-payment-link-12" },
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
    rating: 4.7,
    reviews: 41,
    prices: { "6": 1999, "9": 2799, "12": 3599 },
    mrp: { "6": 3499, "9": 4899, "12": 6299 },
    features: [
      CALLS,
      "Customised diet plan with periodic revisions",
      "23+ live group workout sessions",
      "Diet review calls, twice monthly",
      "Daily meal plate review and progress follow-up on WhatsApp",
      "Access to recipe vault",
    ],
    payLinks: { "6": "https://your-payment-link-6", "9": "https://your-payment-link-9", "12": "https://your-payment-link-12" },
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
    rating: 4.9,
    reviews: 22,
    prices: { "6": 2999, "9": 4199, "12": 5399 },
    mrp: { "6": 4999, "9": 6999, "12": 8999 },
    features: [
      CALLS,
      FIT,
      "Customised diet & workout plan with periodic revisions",
      "41+ live group workout sessions",
      "Diet & fitness review calls, twice monthly",
      "Daily meal plate review and progress follow-up on WhatsApp",
      "Access to recipe vault",
    ],
    payLinks: { "6": "https://your-payment-link-6", "9": "https://your-payment-link-9", "12": "https://your-payment-link-12" },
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
    rating: 4.8,
    reviews: 19,
    prices: { "6": 3499, "9": 4899, "12": 6299 },
    mrp: { "6": 5999, "9": 8399, "12": 10799 },
    features: [
      "Smart nutrition guidance",
      "Exclusive 1:1 video consultations",
      "Expert-guided fitness training",
      "Progress monitoring",
    ],
    payLinks: { "6": "https://your-payment-link-6", "9": "https://your-payment-link-9", "12": "https://your-payment-link-12" },
  },
];