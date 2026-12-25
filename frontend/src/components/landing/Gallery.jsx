import Container from "../layout/Container";

const images = {
  hero: "/gallery/hero.png",
  report: "/gallery/report.png",
  track: "/gallery/track.png",
  rate: "/gallery/rating.png",
  tracking: "/gallery/tracking.png",
  water: "/gallery/water.png",
  electricity: "/gallery/electricity.png",
  furniture: "/gallery/furniture.png",
  internet: "/gallery/internet.png",
  admin: "/gallery/admin.png",
};

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Life on campus
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width="600"
              height="400"
              loading="lazy"
              decoding="async"
              className="aspect-3/2 w-full rounded-xl bg-slate-200 object-cover"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
