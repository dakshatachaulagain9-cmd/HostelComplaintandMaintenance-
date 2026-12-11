import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Welcome, {user.name}
      </h1>
      <p className="mt-1 text-slate-600">
        Your Resolva hostel account details.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-600">Name</p>
          <p className="text-lg font-semibold text-slate-900">{user.name}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600">Role</p>
          <p className="text-lg font-semibold text-slate-900">{user.role}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600">Account created</p>
          <p className="text-lg font-semibold text-slate-900">
            {new Date(user.created_at).toLocaleString()}
          </p>
        </Card>
      </div>
    </Container>
  );
}