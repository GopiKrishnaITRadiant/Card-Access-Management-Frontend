import { Navigate, Route, Routes } from "react-router-dom";

import OverviewPage from "./pages/OverviewPage";
import AccessCardsPage from "./pages/AccessCardsPage";
import DoorsPage from "./pages/DoorsPage";
import PeoplePage from "./pages/PeoplePage";
import DashboardLayout from "./components/layouts/DashboardLayout";
import ActivityLogs from "./pages/ActivityLogsPage";
import AppUsers from "./pages/AppUsersPage";
import Login from "./pages/LoginPage";
import { UserLogin } from "./services/auth-service";
import { ProtectedRoute } from "./ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login onPasswordLogin={UserLogin} />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="overview" element={<OverviewPage />} />
          <Route path="access-cards" element={<AccessCardsPage />} />
          <Route path="doors" element={<DoorsPage />} />
          <Route path="people" element={<PeoplePage />} />
          <Route path="activity-logs" element={<ActivityLogs />} />
          <Route path="app-user" element={<AppUsers />} />
          <Route path="*" element={<Navigate to="/overview" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
