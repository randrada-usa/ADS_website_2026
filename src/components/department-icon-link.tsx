"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

// Scrolls to the home page Departments section. A plain hash link does
// nothing once the URL already ends in #departments, so scroll ourselves.
export function DepartmentIconLink({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const goToDepartments = (event: MouseEvent<HTMLAnchorElement>) => {
    const section = document.getElementById("departments");
    if (!section) return; // not on the home page: let the link navigate
    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", "/#departments");
  };

  return (
    <Link
      className="department-icon-link"
      href="/#departments"
      aria-label={label}
      onClick={goToDepartments}
    >
      {children}
    </Link>
  );
}
