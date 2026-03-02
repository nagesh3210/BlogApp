"use client";

import {
  Search,
  LayoutDashboard,
  PlusCircle,
  Activity,
  User,
  LogOut,
  Newspaper,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../button";

const LeftSideNav = () => {
  const pathname = usePathname();

  const logout = () => {
    document.cookie =
      "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/login";
  };

  const isActive = (href: string) => pathname.startsWith(href);

  const linkClass = (active: boolean) =>
    `flex items-center gap-2 rounded px-3 py-2 transition-colors
     ${
       active
         ? "bg-gray-700 text-gray-100"
         : "text-gray-400 hover:bg-gray-700/50"
     }`;

  return (
    <div className="w-64 bg-gray-800 p-4 h-full relative">
      <nav className="space-y-1">
        <Link
          href="/user/dashboard"
          className={linkClass(isActive("/user/dashboard"))}
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </Link>

        <Link
          href="/user/feed"
          className={linkClass(isActive("/user/search"))}
        >
          <Newspaper className="h-4 w-4" />
          Feed
        </Link>

        <Link
          href="/user/search"
          className={linkClass(isActive("/user/search"))}
        >
          <Search className="h-4 w-4" />
          Search
        </Link>

        <Link
          href="/user/create"
          className={linkClass(isActive("/user/create"))}
        >
          <PlusCircle className="h-4 w-4" />
          Create
        </Link>

        <Link
          href="/user/activity"
          className={linkClass(isActive("/user/activity"))}
        >
          <Activity className="h-4 w-4" />
          Activity
        </Link>

        <Link
          href="/user/profile"
          className={linkClass(isActive("/user/profile"))}
        >
          <User className="h-4 w-4" />
          Profile
        </Link>
      </nav>

      {/* LOGOUT */}
      <div className="absolute bottom-4 left-0 w-full px-4">
        <Button
          variant="ghost"
          className="w-full flex items-center gap-2 text-gray-400 hover:bg-gray-700/50 hover:text-gray-100"
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default LeftSideNav;