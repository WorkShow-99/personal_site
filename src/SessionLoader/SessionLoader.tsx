// src/components/SessionLoader/SessionLoader.tsx
import "./SessionLoader.css";

interface SessionLoaderProps {
  title?: string;
  subtitle?: string;
}

// Full-screen "checking your session" screen. Used by ProtectedRoute / AdminRoute.
export default function SessionLoader({
  title = "Checking your session",
  subtitle = "Just a moment, we're getting things ready.",
}: SessionLoaderProps) {
  return (
    <div className="sl" role="status" aria-live="polite" aria-busy="true">
      <div className="sl__card">
        <div className="sl__orb" aria-hidden="true">
          <span className="sl__ring" />
          <span className="sl__ring sl__ring--inner" />
          <span className="sl__core">P</span>
        </div>

        <div>
          <p className="sl__title">
            {title}
            <span className="sl__dots" aria-hidden="true">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          </p>
          <p className="sl__subtitle">{subtitle}</p>
        </div>

        <div className="sl__bar" aria-hidden="true" />
      </div>
    </div>
  );
}