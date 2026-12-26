import { Link } from "react-router-dom";
import Container from "../components/layout/Container";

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


const steps = [
  {
    number: "01",
    title: "Report a problem",
    text: "Tell the hostel team what’s wrong and where it’s happening.",
    image: images.report,
  },
  {
    number: "02",
    title: "Track the repair",
    text: "Check your dashboard to see when work starts and when it’s done.",
    image: images.track,
  },
  {
    number: "03",
    title: "Rate the fix",
    text: "Once the issue is resolved, let the hostel team know how it went.",
    image: images.rate,
  },
];

const problems = [
  {
    title: "Water and plumbing",
    text: "Leaking taps, blocked drains, no hot water.",
    image: images.water,
  },
  {
    title: "Electricity",
    text: "Broken fans, dead sockets, lights that won’t turn on.",
    image: images.electricity,
  },
  {
    title: "Furniture",
    text: "Broken beds, loose cupboards, damaged desks.",
    image: images.furniture,
  },
  {
    title: "Internet",
    text: "Slow or missing Wi-Fi in your room or floor.",
    image: images.internet,
  },
];


const contactInfo = [
  { label: "Email", value: "support@resolva.com" },
  { label: "Phone", value: "+977 9801111111" },
  { label: "Office", value: "Hostel office, ground floor" },
  { label: "Office hours", value: "Sunday to Friday, 9 AM to 5 PM" },
];

function SectionTitle({ label, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold tracking-[0.14em] text-[#f2a883]">
        {label}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#e6f4ee]">
        {title}
      </h2>
      {text && <p className="mt-3 text-[#9fc4b6]">{text}</p>}
    </div>
  );
}

export default function Landing() {
  return (
    <div className="bg-[#0f1c1a]">
      <Container className="py-12 sm:py-16 lg:py-[68px]">
        {/* Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#6fc4af]">
              HOSTEL SUPPORT
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#e6f4ee] sm:text-5xl lg:text-6xl">
              Every hostel problem, solved.
            </h1>
            <p className="mt-6 text-lg text-[#9fc4b6]">
              Report a hostel issue, follow the repair, and tell us how the fix
              went.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="rounded-[10px] bg-[#6fc4af] px-5 py-3 font-semibold text-[#0f2e26]"
              >
                Create an account
              </Link>
              <Link
                to="/login"
                className="rounded-[10px] border border-[#2c4940] px-5 py-3 font-semibold text-[#e6f4ee]"
              >
                Log in
              </Link>
            </div>
          </div>

          <img
            src={images.hero}
            alt="Students reporting a hostel problem with Resolva"
            className="h-72 w-full rounded-[20px] border border-[#335447] object-cover sm:h-96 lg:h-[420px]"
          />
        </div>

        <div className="my-12 h-px bg-[#2c4940]" />

        <section id="how">
          <SectionTitle label="FROM REPORT TO REPAIR" title="How it works" />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="overflow-hidden rounded-xl border border-[#2c4940] bg-[#162825]"
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-44 w-full object-cover"
                />
                <div className="px-5 py-5">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#f2a883]">
                    {step.number}
                  </p>
                  <p className="mt-2 text-lg font-bold text-[#e6f4ee]">
                    {step.title}
                  </p>
                  <p className="mt-2 text-[15px] text-[#9fc4b6]">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="my-12 h-px bg-[#2c4940]" />

       
        <section id="tracking">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <img
              src={images.tracking}
              alt="Following a repair on the dashboard"
              className="h-72 w-full rounded-[20px] border border-[#335447] object-cover sm:h-96"
            />
            <div>
              <SectionTitle
                label="REPAIR TRACKING"
                title="Always know where your repair is"
                text="No more asking the warden again and again. Every complaint moves from Reported to In progress to Resolved, and you can see it on your dashboard."
              />
              <div className="mt-6 rounded-xl border border-[#2c4940] bg-[#12211e] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl font-bold text-[#e6f4ee]">
                      Tap leaking
                    </p>
                    <p className="text-sm text-[#9fc4b6]">Room 204</p>
                  </div>
                  <span className="rounded-full bg-[#493421] px-3 py-1 text-xs font-semibold text-[#f5b675]">
                    In progress
                  </span>
                </div>
                <div className="my-4 h-px bg-[#2c4940]" />
                <ul className="flex flex-col gap-3 text-sm">
                  <li className="flex items-center gap-3">
                    <span className="flex size-6 items-center justify-center rounded-full bg-[#214237] text-xs font-bold text-[#6fc4af]">
                      ✓
                    </span>
                    <span className="font-semibold text-[#e6f4ee]">
                      Reported
                    </span>
                    <span className="ml-auto text-xs text-[#9fc4b6]">
                      Issue submitted
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex size-6 items-center justify-center rounded-full bg-[#493421] text-xs font-bold text-[#f2a883]">
                      2
                    </span>
                    <span className="font-semibold text-[#e6f4ee]">
                      In progress
                    </span>
                    <span className="ml-auto text-xs text-[#9fc4b6]">
                      Repair underway
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex size-6 items-center justify-center rounded-full bg-[#162825] text-xs font-bold text-[#9fc4b6]">
                      3
                    </span>
                    <span className="font-semibold text-[#e6f4ee]">
                      Resolved
                    </span>
                    <span className="ml-auto text-xs text-[#9fc4b6]">
                      Ready for your feedback
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="my-12 h-px bg-[#2c4940]" />

       
        <section id="features">
          <SectionTitle
            label="WHAT YOU CAN REPORT"
            title="Problems we help fix"
            text="Add a photo with your complaint so the hostel team can see the problem."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((problem) => (
              <div
                key={problem.title}
                className="overflow-hidden rounded-xl border border-[#2c4940] bg-[#162825]"
              >
                <img
                  src={problem.image}
                  alt={problem.title}
                  className="h-40 w-full object-cover"
                />
                <div className="px-5 py-5">
                  <p className="text-lg font-bold text-[#e6f4ee]">
                    {problem.title}
                  </p>
                  <p className="mt-2 text-[15px] text-[#9fc4b6]">
                    {problem.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="my-12 h-px bg-[#2c4940]" />

        <section>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <SectionTitle
                label="FOR THE HOSTEL TEAM"
                title="One place to manage every complaint"
                text="Admins see all complaints, search and filter them, change the status, and remove old ones. Nothing gets lost in messages or on paper."
              />
              <Link
                to="/login"
                className="mt-6 inline-block rounded-[10px] bg-[#6fc4af] px-5 py-3 font-semibold text-[#0f2e26]"
              >
                Log in
              </Link>
            </div>
            <img
              src={images.admin}
              alt="Hostel team managing complaints"
              className="h-72 w-full rounded-[20px] border border-[#335447] object-cover sm:h-96"
            />
          </div>
        </section>

        <div className="my-12 h-px bg-[#2c4940]" />

       
        <section id="contact">
          <SectionTitle
            label="CONTACT"
            title="Get in touch with the hostel team"
            text="Have a question about Resolva or your account? Reach us here."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#2c4940] bg-[#162825] px-5 py-4"
              >
                <p className="text-xs font-bold tracking-[0.14em] text-[#6fc4af]">
                  {item.label.toUpperCase()}
                </p>
                <p className="mt-2 text-[15px] text-[#e6f4ee]">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-[#493421] bg-[#2a2016] px-5 py-4">
            <p className="text-sm font-bold text-[#f5b675]">Urgent problem?</p>
            <p className="mt-1 text-sm text-[#e6cdb0]">
              For fire, electric shock or any danger, call the warden directly.
              Do not wait for a complaint to be answered.
            </p>
          </div>
        </section>
      </Container>
    </div>
  );
}