import { Link } from "react-router";
import { ThemeToggle } from "../components/ThemeToggle";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="flex w-full max-w-xl flex-col items-center gap-12">
        <header className="flex flex-col items-center gap-6">
          <div className="w-[500px] max-w-full p-4">
            <img
              src={logoLight}
              alt="React Router"
              className="block w-full dark:hidden"
            />
            <img
              src={logoDark}
              alt="React Router"
              className="hidden w-full dark:block"
            />
          </div>
        </header>
        <div className="flex w-full max-w-sm items-center justify-center gap-4 px-4">
          <Link
            to="/page1"
            className="font-medium text-primary underline underline-offset-2"
          >
            Page1
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </main>
  );
}
