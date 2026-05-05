import { Link } from "react-router";
import { ThemeToggle } from "../components/ThemeToggle";

export default function Page1() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <div className="grid w-full max-w-sm gap-4 rounded-md border border-border bg-card p-6">
        <h1>Page 1</h1>
        <p>This is page 1.</p>
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="font-medium text-primary underline underline-offset-2"
          >
            Home
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </main>
  );
}
