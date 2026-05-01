import { Link } from "react-router";
import { css } from "../../styled-system/css";
import { ThemeToggle } from "../components/theme-toggle";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main
      className={css({
        alignItems: "center",
        display: "grid",
        justifyItems: "center",
        minH: "viewport",
        px: "4",
        py: "10",
      })}
    >
      <div
        className={css({
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          gap: "12",
          maxW: "xl",
          w: "full",
        })}
      >
        <header
          className={css({
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            gap: "6",
          })}
        >
          <div
            className={css({
              maxW: "full",
              p: "4",
              w: "logo",
            })}
          >
            <img
              src={logoLight}
              alt="React Router"
              className={css({
                display: "block",
                w: "full",
                _dark: {
                  display: "none",
                },
              })}
            />
            <img
              src={logoDark}
              alt="React Router"
              className={css({
                display: "none",
                w: "full",
                _dark: {
                  display: "block",
                },
              })}
            />
          </div>
        </header>
        <div
          className={css({
            alignItems: "center",
            display: "flex",
            gap: "4",
            justifyContent: "center",
            maxW: "sm",
            px: "4",
            w: "full",
          })}
        >
          <Link
            to="/page1"
            className={css({
              color: "primary",
              fontWeight: "medium",
              textDecoration: "underline",
              textUnderlineOffset: "2",
            })}
          >
            Page1
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </main>
  );
}
