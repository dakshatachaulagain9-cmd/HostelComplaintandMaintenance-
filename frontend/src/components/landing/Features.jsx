import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Raise complaints",
    description: "Report a problem in your room in a few clicks.",
  },
  {
    title: "Track progress",
    description: "See if your complaint is pending, in progress or resolved.",
  },
  {
    title: "Maintenance tasks",
    description: "Wardens assign each complaint to the right staff member.",
  },
  {
    title: "Feedback",
    description: "Rate the work after your complaint is resolved.",
  },
];
export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything your hostel needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One portal for complaints and maintenance, built to work well on a
          phone first.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}