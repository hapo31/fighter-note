import { Link } from "react-router";
import { css } from "../../styled-system/css";
import { ThemeToggle } from "../components/theme-toggle";

export default function Page1() {
  return (
    <main
      className={css({
        display: "grid",
        gap: "4",
        minH: "viewport",
        placeItems: "center",
        p: "6",
      })}
    >
      <div
        className={css({
          bg: "surface",
          borderColor: "border",
          borderRadius: "md",
          borderWidth: "1",
          display: "grid",
          gap: "4",
          maxW: "sm",
          p: "6",
          w: "full",
        })}
      >
        <h1>Page 1</h1>
        <p>This is page 1.</p>
        <div
          className={css({
            alignItems: "center",
            display: "flex",
            gap: "4",
            justifyContent: "space-between",
          })}
        >
          <Link
            to="/"
            className={css({
              color: "primary",
              fontWeight: "medium",
              textDecoration: "underline",
              textUnderlineOffset: "2",
            })}
          >
            Home
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </main>
  );
}
