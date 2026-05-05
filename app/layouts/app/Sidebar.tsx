import type { Register } from "react-router";

export default function Sidebar() {
  const menuItems: MenuItem[] = [
    { label: "Home", icon: "🏚️", path: "/" },
    { label: "Profile", icon: "👤", path: "/page1" },
    { label: "Settings", icon: "⚙️", path: "/page1", align: "bottom" },
  ];

  return (
    <aside className="flex w-14 flex-col gap-4 border-border border-r bg-secondary p-4 mobile:fixed mobile:right-0 mobile:bottom-0 mobile:left-0 mobile:h-16 mobile:w-full mobile:border-r-0 mobile:border-t">
      <ul className="flex h-full flex-col gap-4 mobile:flex-row mobile:items-center mobile:justify-center">
        {menuItems.map((item) => (
          <li
            key={item.path}
            className={item.align === "bottom" ? "mt-auto mobile:mt-0" : ""}
          >
            <a
              href={item.path}
              className="flex flex-col items-center gap-2 font-medium text-foreground hover:text-primary"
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
