import { Dashboard } from "@/components/screens/Dashboard";
import { Login } from "@/components/screens/Login";
import { HeaderLayout } from "@/Layouts/HeaderLayout";
import { NonHeaderLayout } from "@/Layouts/NonHeaderLayout";
import { Route, Routes } from "react-router";

const InternalRoutes = () => {
  return (
    <Routes>
      <Route element={<NonHeaderLayout />}>
        <Route path="/" element={<Login />} />
      </Route>
      <Route element={<HeaderLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
};

export { InternalRoutes };
