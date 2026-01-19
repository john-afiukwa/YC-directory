import { auth, signIn, signOut } from "@/auth";
import { BadgePlus, LogIn, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const Navbar = async () => {
  const session = await auth();

  return (
    <div className="px-5 py-3 bg-white shadow-sm font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href="/">
          <Image src="/yclogo.png" alt="logo" width={144} height={30} />
        </Link>

        <div className="flex items-center gap-5">
          {session && session?.user ? (
            <>
              <Link
                className="font-bold uppercase"
                href={`/user/${session?.id}`}
              >
                <span className="max-sm:hidden">{session?.user?.name}</span>
                <Avatar className="size-10 sm:hidden">
                  <AvatarImage
                    src={session?.user?.image || ""}
                    alt={session?.user?.name || ""}
                  />
                  <AvatarFallback>AV</AvatarFallback>
                </Avatar>
              </Link>

              <Link href="/startup/create">
                <span className="border px-4 rounded hover:bg-slate-200 transition max-sm:hidden">
                  Create
                </span>
                <BadgePlus className="size-6 sm:hidden" />
              </Link>

              <form
                action={async () => {
                  "use server";

                  await signOut({ redirectTo: "/" });
                }}
              >
                <button type="submit">
                  <span className="border px-4 rounded hover:bg-slate-200 transition max-sm:hidden">
                    Logout
                  </span>

                  <LogOut className="size-6 sm:hidden text-red-500" />
                </button>
              </form>
            </>
          ) : (
            <form
              action={async () => {
                "use server";

                await signIn("github");
              }}
            >
              <button type="submit">
                <span className="border px-4 rounded hover:bg-slate-200 transition max-sm:hidden">
                  Login
                </span>
                <LogIn className="size-6 sm:hidden text-green-500" />
              </button>
            </form>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
