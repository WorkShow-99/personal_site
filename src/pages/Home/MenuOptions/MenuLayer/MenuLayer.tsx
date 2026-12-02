



import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import "./MenuLayer.css";

type MenuOptionsProps = {
  variant: "desktop" | "overlay";
  onNavigate?: () => void;
  isOnePage?: boolean;
  setisOnePage?: Dispatch<SetStateAction<boolean>>;
};

const menuItems = [
  { label: "Book My Time", href: "/#book", number: "01" },
  { label: "Skills", href: "/#skills", number: "02" },
  { label: "Updates", href: "/#updates", number: "03" },
  { label: "About", href: "/#about", number: "04" },
  { label: "Chat With Me", href: "/chat", number: "05" },
  { label: "Contact", href: "/#contact", number: "06" },
  { label: "Projects", href: "/#projects", number: "07" },
];

export default function MenuLayer({
  variant,
  onNavigate,
  isOnePage,
  setisOnePage,
}: MenuOptionsProps) {
  const isOverlay = variant === "overlay";

  return (
    <>

    <div
      className={`menu-layer  ${isOnePage ? "menu-layer--open" : "menu-layer--closed"}`}
      aria-hidden={!isOnePage}
    >
      <button
        type="button"
        className="menu-layer-close"
        onClick={() => {
          setisOnePage?.(false);
          onNavigate?.();
        }}
        aria-label="Close menu"
        tabIndex={isOnePage ? 0 : -1}
      >
        <span aria-hidden="true">×</span>
        Close
      </button>

{menuItems.map((item) => {
        const className = isOverlay
          ? "navigation-link menu-layer-link"
          : item.label === "Book My Time"
            ? "desktop-nav-link desktop-book-link"
            : "desktop-nav-link";

        const content = (
          <>
            {isOverlay && (
              <span className="navigation-number">
                {item.number}
              </span>
            )   }
            <span className={isOverlay ? "navigation-label" : ""}>
              {item.label}
            </span>

            {isOverlay && (
              <ArrowUpRight
                className="navigation-arrow"
                size={22}
                aria-hidden="true"
              />
            )}
          </>
        );

        const handleClick = () => onNavigate?.();

        if (item.href === "/chat") {
          return (
            <Link
              key={item.number}
              to="/chat"
              className={className}
              onClick={handleClick}
              tabIndex={isOnePage ? 0 : -1}
            >
              {content}
            </Link>
          );
        }

        return (
          <a
            key={item.number}
            href={item.href}
            className={className}
            onClick={handleClick}
            tabIndex={isOnePage ? 0 : -1}
          >
            {content}
          </a>
        );
      })}


    </div>


    
    </>
  );
}
