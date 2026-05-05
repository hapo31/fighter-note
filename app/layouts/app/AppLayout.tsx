import { Outlet } from "react-router";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="flex h-full w-full">
      <Sidebar />
      <Outlet />
    </div>
  );
}
