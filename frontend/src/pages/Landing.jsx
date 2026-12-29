import { Link } from "react-router-dom";
import Container from "../components/layout/Container";

const wardenPhone = "9812304563"; 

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
    title: "Get it resolved",
    text: "When the repair is finished, your complaint shows as resolved.",
    image: images.rate,
  },
];

const problems = [
  { title: "Water and plumbing", text: "Leaking taps, blocked drains, no hot water.", image: images.water },
  { title: "Electricity", text: "Broken fans, dead sockets, lights that won’t turn on.", image: images.electricity },
  { title: "Furniture", text: "Broken beds, loose cupboards, damaged desks.", image: images.furniture },
  { title: "Internet", text: "Slow or missing Wi-Fi in your room or floor.", image: images.internet },
];

const contactInfo = [
  { label: "Email", value: "support@resolva.com" },
  { label: "Phone", value: "+977 9801111111" },
  { label: "Office", value: "Hostel office, ground floor" },
  { label: "Office hours", value: "Sunday to Friday, 9 AM to 5 PM" },
];

const trackingSteps = [
  { mark: "1", title: "Pending", note: "Issue submitted", color: "bg-[#fef3c7] text-[#92400e]" },
  { mark: "2", title: "In progress", note: "Repair underway", color: "bg-[#e1eeff] text-[#1d4f91]" },
  { mark: "3", title: "Resolved", note: "Repair finished", color: "bg-[#ddf3e4] text-[#1f6b3a]" },
];

const card = "overflow-hidden rounded-xl border border-[#e8d9ac] bg-[#fff9e8]";
const picture = "w-full rounded-[20px] border border-[#e8d9ac] object-cover";
const button = "rounded-[10px] bg-[#4f7a3a] px-5 py-3 font-semibold text-white hover:bg-[#3f632e]";
const divider = "my-12 h-px bg-[#e8d9ac]";

function SectionTitle({ label, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold tracking-[0.14em] text-[#9a4a12]">{label}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#12201d]">{title}</h2>
      {text && <p className="mt-3 text-[#354a43]">{text}</p>}
    </div>
  );
}

export default function Landing() {
  return (
    <div className="bg-[#fcf1d0]">
      <Container className="py-12 sm:py-16 lg:py-[68px]">
        {/* Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#3f632e]">HOSTEL SUPPORT</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#12201d] sm:text-5xl lg:text-6xl">
              Every hostel problem, solved.
            </h1>
            <p className="mt-6 text-lg text-[#354a43]">
              Report a hostel issue and follow the repair until it is fixed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className={button}>
                Create an account
              </Link>
              <Link
                to="/login"
                className="rounded-[10px] border border-[#4f7a3a] px-5 py-3 font-semibold text-[#1f3318]"
              >
                Log in
              </Link>
            </div>
          </div>
          <img
            src={images.hero}
            alt="Students reporting a hostel problem with Resolva"
            className={`${picture} h-72 sm:h-96 lg:h-[420px]`}
          />
        </div>

        <div className={divider} />

        <section id="how" className="scroll-mt-20">
          <SectionTitle label="FROM REPORT TO REPAIR" title="How it works" />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className={card}>
                <img src={step.image} alt={step.title} className="h-44 w-full object-cover" />
                <div className="px-5 py-5">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#9a4a12]">{step.number}</p>
                  <p className="mt-2 text-lg font-bold text-[#12201d]">{step.title}</p>
                  <p className="mt-2 text-[15px] text-[#354a43]">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className={divider} />

        <section id="tracking">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <img
              src={images.tracking}
              alt="Following a repair on the dashboard"
              className={`${picture} h-72 sm:h-96`}
            />
            <div>
              <SectionTitle
                label="REPAIR TRACKING"
                title="Always know where your repair is"
                text="No more asking the warden again and again. Every complaint moves from Pending to In progress to Resolved, and you can see it on your dashboard."
              />
              <div className="mt-6 rounded-xl border border-[#e8d9ac] bg-[#fff9e8] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl font-bold text-[#12201d]">Tap leaking</p>
                    <p className="text-sm text-[#354a43]">Room 204</p>
                  </div>
                  <span className="rounded-full bg-[#e1eeff] px-3 py-1 text-xs font-semibold text-[#1d4f91]">
                    In progress
                  </span>
                </div>
                <div className="my-4 h-px bg-[#e8d9ac]" />
                <ul className="flex flex-col gap-3 text-sm">
                  {trackingSteps.map((item) => (
                    <li key={item.title} className="flex items-center gap-3">
                      <span className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${item.color}`}>
                        {item.mark}
                      </span>
                      <span className="font-semibold text-[#12201d]">{item.title}</span>
                      <span className="ml-auto text-xs text-[#354a43]">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className={divider} />

        <section id="features" className="scroll-mt-20">
          <SectionTitle
            label="WHAT YOU CAN REPORT"
            title="Problems we help fix"
            text="Add a photo with your complaint so the hostel team can see the problem."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((problem) => (
              <div key={problem.title} className={card}>
                <img src={problem.image} alt={problem.title} className="h-40 w-full object-cover" />
                <div className="px-5 py-5">
                  <p className="text-lg font-bold text-[#12201d]">{problem.title}</p>
                  <p className="mt-2 text-[15px] text-[#354a43]">{problem.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className={divider} />

        <section>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <SectionTitle
                label="FOR THE HOSTEL TEAM"
                title="One place to manage every complaint"
                text="Admins see all complaints, search and filter them, change the status, and remove old ones. Nothing gets lost in messages or on paper."
              />
              <Link to="/login" className={`mt-6 inline-block ${button}`}>
                Admin log in
              </Link>
            </div>
            <img
              src={images.admin}
              alt="Hostel team managing complaints"
              className={`${picture} h-72 sm:h-96`}
            />
          </div>
        </section>

        <div className={divider} />

        <section id="contact" className="scroll-mt-20">
          <SectionTitle
            label="CONTACT"
            title="Get in touch with the hostel team"
            text="Have a question about Resolva or your account? Reach us here."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((item) => (
              <div key={item.label} className={`${card} px-5 py-4`}>
                <p className="text-xs font-bold tracking-[0.14em] text-[#3f632e]">
                  {item.label.toUpperCase()}
                </p>
                <p className="mt-2 text-[15px] text-[#12201d]">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-[#f2a883] bg-[#ffebdd] px-5 py-4">
            <p className="text-sm font-bold text-[#9a4a12]">Urgent problem?</p>
            <p className="mt-1 text-sm text-[#7a3d10]">
              For fire, electric shock or any danger, call the warden directly.
              Do not wait for a complaint to be answered.
            </p>
            {wardenPhone && (
              <a
                href={`tel:${wardenPhone.replace(/\s/g, "")}`}
                className="mt-2 inline-block font-bold text-[#9a4a12] underline"
              >
                Call the warden: {wardenPhone}
              </a>
            )}
          </div>
        </section>
      </Container>
    </div>
  );
}