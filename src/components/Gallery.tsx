import PhotoWall, { type Photo } from "@/components/PhotoWall";

// 1024x576 photos are marked `wide`; the rest are 1024x683.
const photos: Photo[] = [
  { file: "01.jpg", alt: "A badminton player in red stretching to reach a shot at the net", wide: true },
  { file: "02.jpg", alt: "A table tennis player in red returning a ball as spectators look on" },
  { file: "03.jpg", alt: "A table tennis rally seen over the shoulder of a Canada player" },
  { file: "04.jpg", alt: "A badminton doubles pair in red, one leaping into a smash", wide: true },
  { file: "05.jpg", alt: "A badminton doubles match watched by seated spectators" },
  { file: "06.jpg", alt: "Two tennis players shaking hands at the net after a match" },
  { file: "07.jpg", alt: "A tennis player stepping into a backhand on an indoor court" },
  { file: "08.jpg", alt: "Badminton players and coaches talking between games" },
  { file: "09.jpg", alt: "A badminton player lunging low for the shuttle with his partner behind", wide: true },
  { file: "10.jpg", alt: "A badminton player jumping for an overhead smash as his partner gets ready", wide: true },
  { file: "11.jpg", alt: "Tennis players huddled together talking tactics" },
  { file: "12.jpg", alt: "A badminton player in navy crouched and ready to return" },
  { file: "13.jpg", alt: "A squash player reaching low for the ball on a wooden court" },
  { file: "14.jpg", alt: "Tennis players lined up courtside, rackets in hand" },
  { file: "15.jpg", alt: "A table tennis player tossing the ball to serve" },
  { file: "16.jpg", alt: "A table tennis doubles rally under arena lights" },
  { file: "17.jpg", alt: "A badminton player lunging for a shuttle in front of watching teammates" },
  { file: "18.jpg", alt: "A tennis player stretching up to serve under a white dome", wide: true },
  { file: "19.jpg", alt: "A table tennis player in a black jersey watching the ball onto his bat" },
  { file: "20.jpg", alt: "A tennis player leaping into a serve against a blue dome wall", wide: true },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[var(--ink)] px-6 py-20 lg:px-10">
      <div className="mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
          The tournament experience
        </p>
        <h2 className="font-display mt-4 text-3xl font-medium text-cream sm:text-4xl">
          Competition, community and connection
        </h2>
        <p className="mt-3 max-w-xl text-base text-muted">
          A glimpse of the energy on court and the brotherhood beyond it.
        </p>

        <PhotoWall photos={photos} />
      </div>
    </section>
  );
}
