import { Link } from "react-router-dom";
import Container from "../components/layout/Container";

const steps = [
  {
    number: "01",
    title: "Report a problem",
    text: "Tell the hostel team what’s wrong and where it’s happening.",
  },
  {
    number: "02",
    title: "Track the repair",
    text: "Check your dashboard to see when work starts and when it’s done.",
  },
  {
    number: "03",
    title: "Rate the fix",
    text: "Once the issue is resolved, let the hostel team know how it went.",
  },
];

export default function Landing() {
  return (
    <div className="bg-[#0f1c1a]">
      <Container className="py-12 sm:py-16 lg:py-[68px]">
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

          <div className="rounded-[20px] border border-[#335447] bg-[#17372c] p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-[0.14em] text-[#6fc4af]">
                REPAIR TRACKING
              </p>
              <span className="rounded-md bg-[#214237] px-2 py-1 text-xs font-semibold text-[#9fc4b6]">
                Example
              </span>
            </div>
            <div className="mt-4 rounded-xl border border-[#2c4940] bg-[#12211e] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xl font-bold text-[#e6f4ee]">Tap leaking</p>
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
                  <span className="font-semibold text-[#e6f4ee]">Reported</span>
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
                  <span className="font-semibold text-[#e6f4ee]">Resolved</span>
                  <span className="ml-auto text-xs text-[#9fc4b6]">
                    Ready for your feedback
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="my-12 h-px bg-[#2c4940]" />

        <p className="text-xs font-bold tracking-[0.14em] text-[#f2a883]">
          FROM REPORT TO REPAIR
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#e6f4ee]">
          How it works
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-xl border border-[#2c4940] bg-[#162825] px-5 py-5"
            >
              <p className="text-xs font-bold tracking-[0.14em] text-[#f2a883]">
                {step.number}
              </p>
              <p className="mt-2 text-lg font-bold text-[#e6f4ee]">
                {step.title}
              </p>
              <p className="mt-2 text-[15px] text-[#9fc4b6]">{step.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}