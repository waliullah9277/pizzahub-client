import Link from "next/link";
import {
  Pizza,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
                <Pizza size={25} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-foreground">
                Pizza<span className="text-primary">Hub</span>.
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-muted-foreground">
              Discover your favorite pizzas from local restaurants. Fresh
              flavors, amazing deals, and delicious moments delivered right to
              your doorstep.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex items-center gap-3">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-[#1877F2] hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[19px] w-[19px]"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-[#E4405F] hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[19px] w-[19px]"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit X"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-black hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[17px] w-[17px]"
                  aria-hidden="true"
                >
                  <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.45L5.53 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18h1.73L7.27 3.88H5.4L17.8 20Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-extrabold text-foreground">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Browse Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-5 text-base font-extrabold text-foreground">
              Customer Support
            </h3>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Mail size={18} className="mt-0.5 shrink-0 text-primary" />
                <span>support@pizzahub.com</span>
              </li>

              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Phone size={18} className="mt-0.5 shrink-0 text-primary" />
                <span>+880 1765-883690</span>
              </li>

              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                <span>Dhaka, Bangladesh</span>
              </li>
            </ul>
          </div>

          {/* Explore Menu */}
          <div>
            <h3 className="mb-5 text-base font-extrabold text-foreground">
              Hungry for More?
            </h3>

            <p className="mb-5 text-sm leading-7 text-muted-foreground">
              Explore our delicious menu and discover your next favorite pizza.
            </p>

            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-all hover:bg-primary/90"
            >
              Explore Menu
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {currentYear} PizzaHub. All rights reserved.
          </p>

          <p className="text-xs font-medium text-muted-foreground">
            Made with <span className="text-primary">♥</span> for pizza lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
