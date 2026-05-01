import type { Register } from "react-router";
import { css } from "../../../styled-system/css";

export default function Sidebar() {
  const menuItems: MenuItem[] = [
    { label: "Home", icon: "🏚️", path: "/" },
    { label: "Profile", icon: "👤", path: "/page1" },
    { label: "Settings", icon: "⚙️", path: "/page1", align: "bottom" },
  ];

  return (
    <aside
      className={css({
        bg: "backgroundAccent",
        w: "sidebarRail",
        p: "4",
        borderRight: "1px solid",
        borderColor: "border",
        display: "flex",
        flexDirection: "column",
        gap: "4",
        _mobile: {
          w: "full",
          position: "fixed",
          bottom: "0",
          left: "0",
          right: "0",
          height: "sidebarBottom",
          borderTop: "1px solid",
          borderColor: "border",
        },
      })}
    >
      <ul
        className={css({
          display: "flex",
          flexDirection: "column",
          gap: "4",
          height: "100%",
          _mobile: {
            flexDirection: "row",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
          },
        })}
      >
        {menuItems.map((item) => (
          <li key={item.path}>
            <a
              href={item.path}
              className={css({
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: item.align === "bottom" ? "auto" : undefined,
                gap: "2",
                color: "text",
                fontWeight: "medium",
                _hover: {
                  color: "primary",
                },
              })}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  path: keyof Register["pages"];
  align?: "inherit" | "bottom";
}
