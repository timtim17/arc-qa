import { Link } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { ArcLogoMark } from "./ArcLogoMark";
import arcExtended from "./assets/arc-logo-extended-white.svg";

export function SiteHeader() {
  return (
    <header class="site-header wa-invert">
      <Link href="/" class="site-header-logo" aria-label="ARC Robotics home">
        <span class="site-logo-mark">
          <ArcLogoMark class="site-logo-graphic" />
        </span>
        <img src={arcExtended} alt="ARC Robotics" class="site-logo-extended" />
      </Link>
      <ThemeToggle />
    </header>
  );
}
