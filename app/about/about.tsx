import { NavLink } from "react-router";

export function About() {
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <h1>ABOUT</h1>
        </header>
        <div className="max-w-75 w-full space-y-6 px-4">
          <nav className="rounded-3xl border border-gray-200 p-6 dark:border-gray-700 space-y-4">
            <NavLink to="/" end>
              Portfolio
            </NavLink>
          </nav>
        </div>
      </div>
    </main>
  );
}
