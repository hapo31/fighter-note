import { Outlet } from "react-router";
import { css } from "../../../styled-system/css";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className={css({ w: "full", h: "full", display: "flex" })}>
      <Sidebar />
      <Outlet />
    </div>
  );
}
