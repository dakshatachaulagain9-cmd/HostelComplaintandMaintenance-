import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
const terms = [
  {
    id: "accepting",
    title: "1. Accepting these terms",
    text: "By creating an account on Resolva, you agree to follow these terms. If you do not agree, please do not use the system.",
  },
  {
    id: "account",
    title: "2. Your account",
    text: "You must give a correct name, email and phone number. Keep your password private. You are responsible for everything done through your account.",
  },
  {
    id: "complaints",
    title: "3. Raising complaints",
    text: "Use Resolva only for real hostel problems, such as electrical, plumbing, furniture, cleaning or internet issues. Give a clear title and description so the warden can understand the problem quickly.",
  },
  {
    id: "fair-use",
    title: "4. Fair use",
    text: "Do not send false, repeated or offensive complaints. Do not try to break into other accounts or damage the system. Accounts that misuse Resolva may be removed.",
  },
  {
    id: "handling",
    title: "5. How complaints are handled",
    text: "A warden reviews each complaint and assigns it to a maintenance staff member. You can follow the status from pending to resolved. Repair times depend on the problem and on staff availability.",
  },
  {
    id: "feedback",
    title: "6. Feedback",
    text: "After a complaint is resolved, you can rate the work and leave a comment. Please keep your feedback honest and respectful.",
  },
  {
    id: "privacy",
    title: "7. Your data and privacy",
    text: "Resolva stores your name, email, phone number and complaints only to run the hostel service. Passwords are stored as hashes, so nobody can read them. Your data is not sold or shared with outsiders.",
  },
  {
    id: "changes",
    title: "8. Changes to these terms",
    text: "These terms may change as Resolva grows. When they do, the new version will be shown on this page.",
  },
];
export default function TermsAndCondition() {
  return (
    <>
      <section className="border-b border-slate-200 bg-brand-50 py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
              Legal
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Terms and Conditions
            </h1>
            <p className="mt-3 text-slate-600">
              Please read these terms before you use Resolva, the Hostel
              Complaint and Maintenance System.
            </p>
            <p className="mt-4 text-sm text-slate-500">
              Last updated: December 2026
            </p>
          </div>
        </Container>
      </section>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[14rem_1fr]">
            <nav
              aria-label="Terms sections"
              className="hidden lg:block"
            >
              <div className="sticky top-24">
                <p className="text-sm font-semibold text-slate-900">
                  On this page
                </p>
                <ul className="mt-3 flex flex-col gap-2 border-l border-slate-200">
                  {terms.map((term) => (
                    <li key={term.id}>
                      <a
                        href={`#${term.id}`}
                        className="-ml-px block border-l border-transparent pl-4 text-sm text-slate-600 hover:border-brand-700 hover:text-brand-700"
                      >
                        {term.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
            <div className="flex flex-col gap-4">
              {terms.map((term) => (
                <article
                  key={term.id}
                  id={term.id}
                  className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <h2 className="text-lg font-semibold text-slate-900">
                    {term.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    {term.text}
                  </p>
                </article>
              ))}
              <div className="mt-4 flex flex-col items-center gap-3 rounded-xl bg-slate-50 p-6 text-center">
                <p className="text-slate-600">
                  By registering, you confirm that you have read and accepted
                  these terms.
                </p>
                <Button as={Link} to="/register">
                  Back to register
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}