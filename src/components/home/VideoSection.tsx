import { motion } from "framer-motion";

const VIDEO_ID = "T4x7X5aYiRQ";

export default function VideoSection() {
  return (
    <section className="bg-secondary py-8 md:py-12">
      <div className="mx-auto mb-8 max-w-[1500px] px-4 sm:px-6 md:mb-12 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="mb-3 text-[10px] uppercase tracking-[0.4em] text-primary sm:text-xs">
            #TheFilm
          </p>
          <h2 className="font-display text-3xl text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Experience the <em className="text-primary">story</em>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs text-white/70 sm:text-sm md:mt-4">
            A cinematic look at the artisans, fabrics, and silhouettes behind the Eid Collection.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full overflow-hidden bg-secondary/10"
      >
        <div className="relative aspect-video w-full overflow-hidden">
          {/* Scale iframe up to crop out black letterbox bars from the source video */}
          <div className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0&iv_load_policy=3&disablekb=1&fs=0&cc_load_policy=0`}
              title="Fashion film"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          {/* Block all clicks so play/pause/next buttons never appear */}
          <div className="absolute inset-0" />
        </div>
      </motion.div>
    </section>
  );
}
