import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import { RequireAdmin } from "@/routes/RequireAdmin";
import { PageLoader } from "@/components/ui/PageLoader";
import { NavigationProgress } from "@/components/ui/NavigationProgress";

const ConversationShow = lazy(() =>
  import("@/pages/Conversations/Show").then((m) => ({
    default: m.ConversationShow,
  })),
);
const Login = lazy(() =>
  import("@/pages/Login/Index").then((m) => ({ default: m.Login })),
);
const Register = lazy(() =>
  import("@/pages/Register/Index").then((m) => ({ default: m.Register })),
);
const Dashboard = lazy(() =>
  import("@/pages/Dashboard/Index").then((m) => ({ default: m.Dashboard })),
);
const Documentation = lazy(() =>
  import("@/pages/Documentation/Index").then((m) => ({
    default: m.Documentation,
  })),
);
const Support = lazy(() =>
  import("@/pages/Support/Index").then((m) => ({
    default: m.Support,
  })),
);
const RefundPolicy = lazy(() =>
  import("@/pages/RefundPolicy/Index").then((m) => ({
    default: m.RefundPolicy,
  })),
);
const Instances = lazy(() =>
  import("@/pages/Instances/Index").then((m) => ({ default: m.Instances })),
);
const Bots = lazy(() =>
  import("@/pages/Bots/Index").then((m) => ({ default: m.Bots })),
);
const Conversations = lazy(() =>
  import("@/pages/Conversations/Index").then((m) => ({
    default: m.Conversations,
  })),
);
const Settings = lazy(() =>
  import("@/pages/Settings/Index").then((m) => ({ default: m.Settings })),
);
const Products = lazy(() =>
  import("@/pages/Products/Index").then((m) => ({ default: m.Products })),
);
const AdminUsersPage = lazy(() =>
  import("@/pages/Admin/AdminUsersPage").then((m) => ({
    default: m.AdminUsersPage,
  })),
);
const ForgotPassword = lazy(() =>
  import("@/pages/ForgotPassword/Index").then((m) => ({
    default: m.ForgotPassword,
  })),
);
const VerifyEmail = lazy(() =>
  import("@/pages/VerifyEmail/Index").then((m) => ({
    default: m.VerifyEmail,
  })),
);
const ResetPassword = lazy(() =>
  import("@/pages/ResetPassword/Index").then((m) => ({
    default: m.ResetPassword,
  })),
);

export function AppRoutes() {
  return (
    <BrowserRouter>
      <NavigationProgress />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/docs"
            element={
              <PrivateRoute>
                <Documentation />
              </PrivateRoute>
            }
          />
          <Route
            path="/support"
            element={
              <PrivateRoute>
                <Support />
              </PrivateRoute>
            }
          />
          <Route
            path="/refund-policy"
            element={
              <PrivateRoute>
                <RefundPolicy />
              </PrivateRoute>
            }
          />
          <Route
            path="/instances"
            element={
              <PrivateRoute requirePlan>
                <Instances />
              </PrivateRoute>
            }
          />
          <Route
            path="/bots"
            element={
              <PrivateRoute requirePlan>
                <Bots />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <RequireAdmin>
                <AdminUsersPage />
              </RequireAdmin>
            }
          />
          <Route
            path="/conversations"
            element={
              <PrivateRoute requirePlan>
                <Conversations />
              </PrivateRoute>
            }
          />
          <Route
            path="/conversations/:id"
            element={
              <PrivateRoute requirePlan>
                <ConversationShow />
              </PrivateRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateRoute>
                <Settings />
              </PrivateRoute>
            }
          />
          <Route
            path="/products"
            element={
              <PrivateRoute>
                <Products />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
