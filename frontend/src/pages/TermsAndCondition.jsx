import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
const terms = [
  {
    title: "1. Accepting these terms",
    text: "By creating an account on Resolva, you agree to follow these terms. If you do not agree, please do not use the system.",
  },
  {
    title: "2. Your account",
    text: "You must give a correct name, email and phone number. Keep your password private. You are responsible for everything done through your account.",
  },
  {
    title: "3. Raising complaints",
    text: "Use Resolva only for real hostel problems, such as electrical, plumbing, furniture, cleaning or internet issues. Give a clear title and description so the warden can understand the problem quickly.",
  },
  {
    title: "4. Fair use",
    text: "Do not send false, repeated or offensive complaints. Do not try to break into other accounts or damage the system. Accounts that misuse Resolva may be removed.",
  },
  {
    title: "5. How complaints are handled",
    text: "A warden reviews each complaint and assigns it to a maintenance staff member. You can follow the status from pending to resolved. Repair times depend on the problem and on staff availability.",
  },
  {
    title: "6. Feedback",
    text: "After a complaint is resolved, you can rate the work and leave a comment. Please keep your feedback honest and respectful.",
  },
  {
    title: "7. Your data and privacy",
    text: "Resolva stores your name, email, phone number and complaints only to run the hostel service. Passwords are stored as hashes, so nobody can read them. Your data is not sold or shared with outsiders.",
  },
  {
    title: "8. Changes to these terms",
    text: "These terms may change as Resolva grows. When they do, the new version will be shown on this page.",
  },
];
export default function TermsAndCondition() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-center text-slate-600">
            Please read these terms before you use Resolva, the Hostel
            Complaint and Maintenance System.
          </p>
          <div className="mt-10 flex flex-col gap-6">
            {terms.map((term) => (
              <div key={term.title}>
                <h2 className="text-lg font-semibold text-slate-900">
                  {term.title}
                </h2>
                <p className="mt-2 text-slate-600">{term.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button as={Link} to="/register">
              Back to register
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}