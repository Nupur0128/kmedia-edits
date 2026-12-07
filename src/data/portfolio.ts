export type Category =
  | "Reels & Shorts"
  | "YouTube Videos"
  | "Podcasts"
  | "UGC"
  | "Brand Ads"
  | "Cinematic Shoots"
  | "Photography"
  | "AI Edits";

export type Project = {
  id: number;
  title: string;
  category: Category;
  format: string;
  duration: string;
  image: string;
  shape: "portrait" | "square" | "landscape";
  videoId?: string;
};

export const categories = [
  "All",
  "Reels & Shorts",
  "YouTube Videos",
  "Podcasts",
  "UGC",
  "Brand Ads",
  "Cinematic Shoots",
  "Photography",
  "AI Edits",
] as const;

export const projects: Project[] = [
  // ================= UGC VIDEOS =================
  {
    id: 1,
    title: "Product Review Video",
    category: "UGC",
    format: "PRODUCT REVIEW",
    duration: "UGC",
    image: "",
    shape: "portrait",
    videoId: "1tB8j9r32u6rvFPLE1IVxtOBJTboaZKzJ",
  },
  {
    id: 2,
    title: "Unboxing Experience",
    category: "UGC",
    format: "UNBOXING",
    duration: "UGC",
    image: "",
    shape: "square",
    videoId: "1WbGoaebET3U8pduZdYka1cQ94qDhO2yx",
  },
  {
    id: 3,
    title: "Lifestyle Product Video",
    category: "UGC",
    format: "LIFESTYLE UGC",
    duration: "UGC",
    image: "",
    shape: "landscape",
    videoId: "1f05cUgYBHHQHYuYajSdrxy79mg949DYb",
  },
  {
    id: 4,
    title: "Beauty Product Demonstration",
    category: "UGC",
    format: "PRODUCT DEMO",
    duration: "UGC",
    image: "",
    shape: "portrait",
    videoId: "1xttKgw07MOV9WJ_gZqTJcRIza52e0Fwj",
  },

  // ================= REELS & SHORTS =================
  {
    id: 5,
    title: "Educational Content",
    category: "Reels & Shorts",
    format: "EDUCATIONAL",
    duration: "SHORT-FORM",
    image: "",
    shape: "square",
    videoId: "1-bk0r4_3yRIJ9OjAWfwWKZ630JjHdmPn",
  },
  {
    id: 6,
    title: "Social Media Campaign",
    category: "Reels & Shorts",
    format: "SOCIAL MEDIA",
    duration: "SHORT-FORM",
    image: "",
    shape: "portrait",
    videoId: "17wevyacOmU0_KCnqYMIvoZ0YQ3WbOV1O",
  },
  {
    id: 7,
    title: "Creator & Personal Brand Reel",
    category: "Reels & Shorts",
    format: "CREATOR CONTENT",
    duration: "SHORT-FORM",
    image: "",
    shape: "landscape",
    videoId: "1oKrNAs13IlrEcg8t9ZRvaSuycFcqo23S",
  },
  {
    id: 8,
    title: "Lifestyle & Trending Reel",
    category: "Reels & Shorts",
    format: "LIFESTYLE",
    duration: "SHORT-FORM",
    image: "",
    shape: "square",
    videoId: "1ziNUXa8ZF8IvQ0rphPzk7D8AaGqVXWyI",
  },
  {
    id: 9,
    title: "Product Promotional Video",
    category: "Reels & Shorts",
    format: "BRAND CONTENT",
    duration: "SHORT-FORM",
    image: "",
    shape: "portrait",
    videoId: "1Q93tHgbw4FehDwj4o1omX0iu-QfMC6Di",
  },
  {
    id: 10,
    title: "Personal Branding Video",
    category: "Reels & Shorts",
    format: "PERSONAL BRAND",
    duration: "SHORT-FORM",
    image: "",
    shape: "landscape",
    videoId: "1SF1E3GBjeckMQgUVy0EHB7ADCN3oISFL",
  },
  {
    id: 11,
    title: "Brand Storytelling",
    category: "Reels & Shorts",
    format: "BRAND CONTENT",
    duration: "SHORT-FORM",
    image: "",
    shape: "square",
    videoId: "1fVSAt2WjV2ueRLM6HccoKy2UdsNsTPiE",
  },
  {
    id: 12,
    title: "Product Showcase",
    category: "Reels & Shorts",
    format: "PRODUCT VIDEO",
    duration: "SHORT-FORM",
    image: "",
    shape: "portrait",
    videoId: "1FDqZ_snn_G5HkmJ8X347rN7M7ubbcx7v",
  },
  {
    id: 13,
    title: "Promotional Reel",
    category: "Reels & Shorts",
    format: "PROMOTIONAL",
    duration: "SHORT-FORM",
    image: "",
    shape: "landscape",
    videoId: "14zZauIPNw0tLFLyiws8edhEa-OvkGZis",
  },
  {
    id: 14,
    title: "Short-Form Video Edit",
    category: "Reels & Shorts",
    format: "SHORT-FORM",
    duration: "SHORT-FORM",
    image: "",
    shape: "square",
    videoId: "1t6Vu6j2VFldluJGdvlQp8lkRxrNGxqTu",
  },

  // ================= PODCAST VIDEOS =================
  {
    id: 15,
    title: "Multi-Camera Podcast",
    category: "Podcasts",
    format: "VIDEO PODCAST",
    duration: "48:20",
    image: "",
    shape: "landscape",
    videoId: "1f9hjM1PKKV7FkdO_ahHuZePkaIvWdL9p",
  },
  {
    id: 16,
    title: "Studio Interview",
    category: "Podcasts",
    format: "INTERVIEW",
    duration: "32:45",
    image: "",
    shape: "portrait",
    videoId: "1Pd_MOsrQlPinomiDd_7HgVyV77en-_pN",
  },
  {
    id: 17,
    title: "Creator Conversation",
    category: "Podcasts",
    format: "CREATOR PODCAST",
    duration: "26:15",
    image: "",
    shape: "square",
    videoId: "1PbibY4I-EEqkah1lT9fFtCRNS2r81D9d",
  },
];

/** Returns the first portfolio project in a category that has a Drive video ID. */
export function getHeroVideoByCategory(category: Category): Project | undefined {
  return projects.find(
    (project) => project.category === category && Boolean(project.videoId),
  );
}

/** Returns a random portfolio project that has a Drive video ID. */
export function getRandomHeroVideo(): Project | undefined {
  const videoProjects = projects.filter((project) => Boolean(project.videoId));
  if (videoProjects.length === 0) return undefined;

  return videoProjects[Math.floor(Math.random() * videoProjects.length)];
}
