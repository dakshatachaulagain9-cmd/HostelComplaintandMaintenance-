import Container from "../layout/Container";
import Card from "../ui/Card";

export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <section className="bg-brand-50 py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-md">
          <Card>
            <h1 className="text-center text-2xl font-bold text-slate-900">
              {title}
            </h1>
            <p className="mt-2 text-center text-slate-600">{subtitle}</p>
            <div className="mt-6">{children}</div>
            <p className="mt-6 text-center text-sm text-slate-600">{footer}</p>
          </Card>
        </div>
      </Container>
    </section>
  );
}