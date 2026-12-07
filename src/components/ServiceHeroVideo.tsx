import { motion } from "framer-motion";
import type { Project } from "../data/portfolio";

type ServiceHeroVideoProps = {
  video: Project;
  leftLabel?: string;
  rightLabel?: string;
  orientation?: "portrait" | "landscape";
};

/** Renders a featured portfolio video in the right column of a service hero. */
export default function ServiceHeroVideo({
  video,
  leftLabel,
  rightLabel,
  orientation,
}: ServiceHeroVideoProps) {
  if (!video.videoId) return null;

  const isPortrait =
    orientation === "portrait" ||
    (!orientation &&
      (video.category === "Reels & Shorts" || video.category === "UGC"));

  return (
    <motion.div
      initial={{ opacity: 0, x: 35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={
        isPortrait ? "w-full max-w-[320px] sm:max-w-[360px] mx-auto" : "w-full"
      }
    >
      <div
        className={`relative w-full overflow-hidden rounded-[22px] bg-black shadow-2xl ${
          isPortrait ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        <iframe
          src={`https://drive.google.com/file/d/${video.videoId}/preview`}
          title={video.title}
          className="video-iframe-responsive"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>

      <div className="flex justify-between items-center mt-4 gap-3">
        <span className="text-[10px] md:text-xs tracking-[0.2em] text-black/45 font-semibold uppercase">
          {leftLabel ?? video.format}
        </span>

        <span className="text-[10px] md:text-xs tracking-[0.2em] text-brand-red font-semibold uppercase text-right">
          {rightLabel ?? video.title}
        </span>
      </div>
    </motion.div>
  );
}
