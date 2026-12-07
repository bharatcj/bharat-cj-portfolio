import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="relative border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm text-ink-faint sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-display text-base font-semibold text-ink-soft">
            bharat<span className="text-gradient">.cj</span>
          </p>
          <p>
            © {new Date().getFullYear()} {profile.fullName}. Designed and engineered by me.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline transition-colors hover:text-ink">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline transition-colors hover:text-ink">
            LinkedIn
          </a>
          <a href="/resume" className="link-underline transition-colors hover:text-ink">
            Resume
          </a>
          <a href="#top" className="link-underline transition-colors hover:text-ink">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
