import { AuthPageSkeleton } from "@/components/user/auth/shared/AuthPageSkeleton";

export default function LoginLoading() {
  return <AuthPageSkeleton showStepper={false} />;
}
