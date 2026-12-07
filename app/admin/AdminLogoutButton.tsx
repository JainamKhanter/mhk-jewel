
"use client";

import { signOut } from "next-auth/react";

export default function AdminLogoutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ redirectTo: "/admin/login" })}
      className="rounded-md border border-[#d8cbb8] px-5 py-2.5 text-sm text-[#30291f] transition hover:bg-[#eee7dc]"
    >
      Sign Out
    </button>
  );
}
