import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import OrgAdminLogin from '../pages/OrgAdminLogin';
import OrgAdminSignup from '../pages/OrgAdminSignup';
import SuperAdminLogin from '../pages/SuperAdminLogin';
import SuperAdminSignup from '../pages/SuperAdminSignup';
import FeatureFlags from '../pages/FeatureFlags';
import Organizations from '../pages/Organizations';
import UserCheck from '../pages/UserCheck';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/superadmin/login" replace />} />
      <Route path="/superadmin/login" element={<SuperAdminLogin />} />
      <Route path="/superadmin/signup" element={<SuperAdminSignup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/org/login" element={<OrgAdminLogin />} />
      <Route path="/org/signup" element={<OrgAdminSignup />} />
      <Route path="/organizations" element={<Organizations />} />
      <Route path="/feature-flags" element={<FeatureFlags />} />
      <Route path="/user-check" element={<UserCheck />} />
      <Route path="*" element={<Navigate to="/superadmin/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
