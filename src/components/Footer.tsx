import { FaArrowUp } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="sec t-black edge-white footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {year} {profile.name}. All rights reserved.
        </p>
        <a href="#home" className="btn btn-white btn-sm">
          Back to top <FaArrowUp className="btn-arrow-up" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
