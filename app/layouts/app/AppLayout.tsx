import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div>
      <Sidebar />
      <Outlet />
    </div>
  );
}
