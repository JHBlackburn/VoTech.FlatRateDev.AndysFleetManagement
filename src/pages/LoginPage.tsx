import { Link } from "react-router-dom";
import { KeyRound, UserRound } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import PageHeader from "../components/PageHeader";
import demoData from "../data/demoData.json";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f8faf7] text-andys-black">
      <PageHeader />
      <main className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-16">
        <section className="rounded border border-neutral-200 bg-white p-6 shadow-sm">
          <BrandLogo />
          <h1 className="mt-8 text-3xl font-black tracking-normal">Demo login</h1>
          <p className="mt-3 text-sm font-medium leading-6 text-neutral-600">
            This route is intentionally fake. Use the emergency flow to continue as guest, sign in as Sarah Jenkins, or
            use Marcus Bell's Andy's+ account.
          </p>
          <Link
            to="/im-stuck"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded bg-andys-emergency px-5 py-3 text-sm font-black uppercase tracking-normal text-white shadow-emergency"
          >
            <KeyRound aria-hidden="true" className="h-5 w-5" />
            Start Rescue Flow
          </Link>
        </section>

        <section className="grid gap-4">
          {demoData.users.map((user) => (
            <article key={user.id} className="rounded border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 place-items-center rounded bg-andys-black text-white">
                  <UserRound aria-hidden="true" className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-black">{user.name || "Guest Driver"}</h2>
                  <p className="text-sm font-medium text-neutral-600">{user.company || "No saved company"}</p>
                  <p className="mt-2 text-xs font-black uppercase tracking-normal text-andys-green">
                    {user.membershipStatus === "andys_plus" ? "Andy's+ member" : "Standard demo identity"}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
