import Container from "../components/layout/Container";

const sections = [
  {
    id: "definitions",
    title: "Definitions",
    clauses: [
      "“Resolva”, “the Service”, “we” and “us” mean the hostel complaint and maintenance system and the hostel administration that runs it.",
      "“You” means any person who registers an account.",
      "“Hosteller” means a resident of the hostel. “Admin” means a member of the hostel staff with an administrator account.",
      "“Complaint” means a report of a maintenance problem, including its title, category, description and an optional photo.",
    ],
  },
  {
    id: "acceptance",
    title: "Accepting these terms",
    clauses: [
      "When you register, you must tick the box to confirm that you have read and agree to these terms.",
      "If you do not agree, do not register or use the Service.",
      "The Service is for residents of this hostel and its staff. Do not register if you are neither.",
    ],
  },
  {
    id: "account",
    title: "Your account",
    clauses: [
      "Give your correct name, email address, block and room number when you register. You can correct them later on your Profile page.",
      "Each person may have one account. Your email address is your login.",
      "Keep your password private. You are responsible for everything done through your account.",
      "Passwords are stored in an encrypted form. Nobody on the hostel staff can read your password.",
      "Tell the hostel administration straight away if you think someone else has used your account.",
    ],
  },
  {
    id: "picture",
    title: "Profile picture",
    clauses: [
      "Every hosteller must add a profile picture after the first login, before using the rest of the Service. For Admin accounts it is optional.",
      "A profile picture must be a JPG, PNG or WebP file of up to 2 MB.",
      "Use a picture of yourself. Do not use a picture of another person, or any picture that is offensive.",
    ],
  },
  {
    id: "complaints",
    title: "Submitting complaints",
    clauses: [
      "Submit a complaint only for a real maintenance problem in the hostel, such as plumbing, electricity, furniture or internet.",
      "Give a clear title, a category and a description of the problem. Your own complaints must each have a different title.",
      "You may attach one photo to a complaint. It must be a JPG, PNG or WebP file of up to 3 MB.",
      "You can edit or delete your own complaint only while its status is Pending. After that, only the hostel staff can change it.",
      "The hostel staff set the status of a complaint to Pending, In progress or Resolved. We do not promise a repair within a fixed time.",
      "For emergencies such as fire, electric shock or flooding, call the warden or the emergency services directly. Do not wait for a reply on Resolva.",
    ],
  },
  {
    id: "information",
    title: "Your information",
    clauses: [
      "We store your name, email address, phone number (if you add it), block, room number, profile picture, and your complaints with their photos.",
      "We use this information only to run the Service. We do not sell it, and we do not give it to outside companies.",
      "Your complaints and their photos can be seen by you and by the hostel staff. Other hostellers cannot see them.",
      "When you log in, the website keeps a login cookie in your browser. It is removed when you log out.",
      "If your account is deleted, your profile picture, your complaints and their photos are deleted with it.",
    ],
  },
  {
    id: "rules",
    title: "Rules of use",
    clauses: [
      "Do not post false, abusive or threatening content in a complaint.",
      "Do not use another person's account, or pretend to be another person.",
      "Do not try to get around the login, break into the system, or upload files that are not genuine images.",
      "Do not use the Service for anything other than hostel complaints and maintenance.",
    ],
  },
  {
    id: "staff",
    title: "Rights of the hostel staff",
    clauses: [
      "The hostel staff can see all complaints and all hosteller accounts.",
      "They can change the status of any complaint, and can edit or delete a complaint that breaks these terms.",
      "They can delete a hosteller account that breaks these terms. Admin accounts cannot be deleted through the website.",
    ],
  },
  {
    id: "availability",
    title: "Availability of the Service",
    clauses: [
      "We try to keep the Service running, but it may be unavailable from time to time, for example during maintenance.",
      "We are not responsible for any loss caused by a delay in repairs or by the Service being unavailable.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    clauses: [
      "We may change these terms. The effective date at the top of this page shows when they were last updated.",
      "If you keep using the Service after a change, you accept the updated terms.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    clauses: [
      "For any question about these terms, use the contact details in the Contact section of the home page.",
    ],
  },
];

export default function TermsAndCondition() {
  return (
    <div className="bg-[#fcf1d0]">
      <Container className="py-12 sm:py-16">
        <header className="border-b border-[#e8d9ac] pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-[#12201d] sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-[#52665f]">
            Resolva Hostel Complaint and Maintenance System
          </p>
          <p className="mt-1 text-sm text-[#52665f]">
            Effective from 25 December 2026
          </p>
          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[#354a43]">
            Please read these terms before you create an account. They explain
            how Resolva may be used, what we keep about you, and what we expect
            from residents and staff.
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <nav aria-label="Contents" className="h-fit lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-[#12201d]">Contents</p>
            <ol className="mt-3 flex flex-col gap-2 border-l-2 border-[#a8c686] pl-4 text-sm">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[#52665f] hover:text-[#3f632e] hover:underline"
                  >
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl rounded-2xl border border-[#e8d9ac] bg-[#fff9e8] p-6 sm:p-8">
            {sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-t border-[#e8d9ac] py-8 first:border-t-0 first:pt-0"
              >
                <h2 className="text-lg font-bold text-[#12201d]">
                  {sectionIndex + 1}. {section.title}
                </h2>
                <ol className="mt-4 flex flex-col gap-3">
                  {section.clauses.map((clause, clauseIndex) => (
                    <li key={clause} className="flex gap-4">
                      <span className="w-10 shrink-0 text-[15px] leading-7 text-[#3f632e]">
                        {sectionIndex + 1}.{clauseIndex + 1}
                      </span>
                      <p className="text-[15px] leading-7 text-[#354a43]">
                        {clause}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}