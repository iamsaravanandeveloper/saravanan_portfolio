import {
  Code2,
  ExternalLink,
  GitBranch,
  Mail,
  Phone,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { contactLinks } from "../data/portfolioData";

const iconMap = {
  email: Mail,
  phone: Phone,
  github: GitBranch,
  leetcode: Code2,
};

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <Reveal className="contact-card">
        <div className="contact-copy">
          <p className="section-eyebrow">06 · LET'S CONNECT</p>
          <h2>Have an opportunity or an engineering problem to discuss?</h2>
          <p>
            Reach out by email or connect through GitHub and LeetCode.
          </p>
        </div>

        <div className="contact-links">
          {contactLinks.map((link) => {
            const Icon = iconMap[link.type];
            const external = link.href.startsWith("http");

            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                <Icon size={19} />

                <span>
                  <small>{link.label}</small>
                  {link.value}
                </span>

                <ExternalLink size={16} />
              </a>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
