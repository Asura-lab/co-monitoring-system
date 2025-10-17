"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function Navbar() {
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const pathname = usePathname();

  // Hide nav on auth pages
  const isAuthPage = pathname === "/auth/signin" || pathname === "/auth/signup";

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          CO Monitoring System
        </Link>

        {!isAuthPage && (
          <div className="space-x-4">
            <Link href="/" className="hover:text-gray-300">
              Home
            </Link>

            {isAuthenticated && (
              <>
                <Link href="/dashboard" className="hover:text-gray-300">
                  Dashboard
                </Link>
                <Link href="/profile" className="hover:text-gray-300">
                  Profile
                </Link>
              </>
            )}

            {!isLoading && (
              <>
                {isAuthenticated ? (
                  <div className="inline-block">
                    <span className="mr-2">Hi, {user.name}</span>
                    <button
                      onClick={logout}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <>
                    <Link
                      href="/auth/signin"
                      className="hover:text-gray-300 bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="hover:text-gray-300 border border-indigo-600 px-3 py-1 rounded"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
