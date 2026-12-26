"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, type NavItem } from "@/data/navigation";
import styles from "./Navbar.module.css";

// Keep in sync with the media query in Navbar.module.css.
const isDesktop = () => window.matchMedia("(min-width: 75rem)").matches;

// True on the item's own page and on every page in its dropdown.
function isInSection(item: NavItem, pathname: string) {
  return (
    pathname === item.href ||
    (item.children?.some((child) => child.href === pathname) ?? false)
  );
}

// To change the menu links, edit data/navigation.ts.
export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu
  const [openItem, setOpenItem] = useState<string | null>(null); // open dropdown

  function closeAll() {
    setMenuOpen(false);
    setOpenItem(null);
  }

  // Close an open dropdown when tapping elsewhere on the page.
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (isDesktop() && !navRef.current?.contains(event.target as Node)) {
        setOpenItem(null);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "Escape") return;
    if (openItem) {
      // Return focus to the button, since the focused link is about to be hidden.
      const list = document.getElementById(dropdownId(openItem));
      if (list?.contains(document.activeElement)) {
        (list.previousElementSibling as HTMLElement).focus();
      }
      setOpenItem(null);
    } else if (menuOpen) {
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <nav
      ref={navRef}
      className={styles.navbar}
      aria-label="Main"
      onKeyDown={handleKeyDown}
    >
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo} onClick={closeAll}>
          Math and AI 4 Girls
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setOpenItem(null);
          }}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <ul
          id="main-menu"
          className={`${styles.menu} ${menuOpen ? styles.menuOpen : ""}`}
        >
          {navigation.map((item) => {
            const open = openItem === item.label;

            return (
              <li
                key={item.label}
                className={`${styles.item} ${isInSection(item, pathname) ? styles.active : ""}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && isDesktop()) {
                    setOpenItem(item.children ? item.label : null);
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse" && isDesktop()) setOpenItem(null);
                }}
                onBlur={(event) => {
                  const next = event.relatedTarget;
                  if (next && isDesktop() && !event.currentTarget.contains(next)) {
                    setOpenItem(null);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={closeAll}
                >
                  {item.label}
                </Link>

                {item.children && (
                  <>
                    <button
                      type="button"
                      className={styles.toggle}
                      aria-label={`${item.label} pages`}
                      aria-expanded={open}
                      aria-controls={dropdownId(item.label)}
                      onClick={(event) => {
                        // Hovering already opened it, so a mouse click keeps it open.
                        const { pointerType } = event.nativeEvent as PointerEvent;
                        const hovering = pointerType === "mouse" && isDesktop();
                        setOpenItem(open && !hovering ? null : item.label);
                      }}
                    >
                      <span aria-hidden="true">{open ? "\u2212" : "+"}</span>
                    </button>

                    <ul
                      id={dropdownId(item.label)}
                      className={`${styles.dropdown} ${open ? styles.dropdownOpen : ""}`}
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={styles.dropdownLink}
                            aria-current={pathname === child.href ? "page" : undefined}
                            onClick={closeAll}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

function dropdownId(label: string) {
  return `menu-${label.toLowerCase().replaceAll(" ", "-")}`;
}
