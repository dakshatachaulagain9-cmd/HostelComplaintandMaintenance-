import { Navigate } from "react-router-dom";
import Container from "../components/layout/Container";
import AvatarUploader from "../components/profile/AvatarUploader";
import { useAuth } from "../hooks/useAuth";

export default function AddPicture() {
  const { user } = useAuth();
  if (user.avatar_path) return <Navigate to="/dashboard" replace />;

  return (
    <Container className="py-8">
      <h1 className="mb-4 text-2xl font-bold">Add your profile picture</h1>
      <AvatarUploader />
    </Container>
  );
}