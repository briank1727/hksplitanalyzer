"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Button from "@/components/Button";
import logo from "@/public/logo.png";
import dashmaster from "@/public/dashmaster.png";

const HELP_URL =
  "https://github.com/briank1727/hksplitanalyzer/blob/master/README.md";

// The header shared by every page: the Dashmaster icon (top-left), the logo
// (centre) and the Reelbugs and Help buttons (top-right). The icon and the logo
// both link to the home page.
export default function SiteHeader({
  onHomeClick,
}: {
  // Called when the icon or logo is clicked, in addition to navigating home. The
  // home page uses it to switch back to the ComSOB tab, since navigating to the
  // page you are already on doesn't reset it.
  onHomeClick?: () => void;
}) {
  const router = useRouter();
  const onReelbugs = usePathname() === "/reelbugs";

  return (
    <header className="relative flex flex-col items-center justify-center px-4 pt-16 text-center sm:pt-3">
      <Link
        href="/"
        onClick={onHomeClick}
        aria-label="Home"
        className="absolute left-2.5 top-2.5"
      >
        <Image src={dashmaster} alt="" width={64} draggable={false} />
      </Link>
      {/* Crop off the logo's top ornament; percentage margins scale with the wrapper width. */}
      <Link
        href="/"
        onClick={onHomeClick}
        className="block w-full max-w-[26rem] overflow-hidden"
      >
        <Image
          src={logo}
          alt="HK Split Analyzer"
          priority
          draggable={false}
          className="block h-auto w-full"
          style={{ marginTop: "-7.5%" }}
        />
      </Link>
      <div className="absolute right-4 top-4 flex gap-2">
        <Button
          size="sm"
          active={onReelbugs}
          aria-current={onReelbugs ? "page" : undefined}
          onClick={() => router.push("/reelbugs")}
        >
          Reelbugs
        </Button>
        <Button
          size="sm"
          onClick={() => window.open(HELP_URL, "_blank", "noopener,noreferrer")}
        >
          Help
        </Button>
      </div>
    </header>
  );
}
