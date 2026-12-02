
import "./HerooFooter.css";

type HerooFooterProps = {
  bookingHref?: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
  email?: string;
};

const HerooFooter = ({
  bookingHref = "#booking",
  github,
  linkedin,
  instagram,
  email,
}: HerooFooterProps) => {
  const activities = [
    { label: "Coffee / Tea", activity: "coffee" },
    { label: "Movie", activity: "movie" },
    { label: "Hangout", activity: "hangout" },
    { label: "Work Together", activity: "collaboration" },
  ];

  const socials = [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
    { label: "Instagram", href: instagram },
    { label: "Email", href: email ? `mailto:${email}` : undefined },
  ].filter((item) => item.href);

  return (
    <footer className="heroo-footer">
      <div className="heroo-footer-content">

        <p className="heroo-footer-eyebrow">
           & MAKE PLANS
        </p>

        <div className="heroo-footer-activities">
          {activities.map((item) => (
            <a
              key={item.activity}
              href={`${bookingHref}?activity=${item.activity}`}
              className="heroo-footer-pill"
            >
              {item.label}
            </a>
          ))}
        </div>

        <h2 className="heroo-footer-heading">
          So, when are we meeting?
        </h2>

        <p className="heroo-footer-description">
          Good conversations, new experiences, crazy ideas
          and things worth building together.
        </p>

        {socials.length > 0 && (
          <div className="heroo-footer-social-section">
            <p className="heroo-footer-social-title">
              FIND ME AROUND THE INTERNET
            </p>

            <div className="heroo-footer-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        )}

      </div>

      <div className="heroo-footer-bottom">
        <span>PRITAM.</span>
        <span>Made with curiosity.</span>
        <span>© {new Date().getFullYear()} Pritam</span>
      </div>
    </footer>
  );
};

export default HerooFooter;
