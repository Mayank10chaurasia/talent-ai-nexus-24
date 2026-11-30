import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import type { Role } from "@/types";

export function RequireRole({ role, children }: { role: Role; children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const loc = useLocation();
  if (loading && !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  if (user.role !== role) return <Navigate to={user.role === "company" ? "/company" : "/candidate"} replace />;
  return <>{children}</>;
}
