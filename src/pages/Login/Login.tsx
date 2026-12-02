
import { useRef, useState, type FormEvent } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  type To,
} from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  loginUser,
  loginWithGoogle,
} from "../../features/auth/authThunks";

gsap.registerPlugin(useGSAP);

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const pageRef = useRef<HTMLElement>(null);

  const { loading, error } = useAppSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const destination = getLoginDestination(location.state);

  useGSAP(
    () => {
      gsap.from(".login-card", {
        y: 25,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.7,
        ease: "power3.out",
      });
    },
    { scope: pageRef }
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await dispatch(loginUser({ email, password })).unwrap();
      navigate(destination, { replace: true });
    } catch {
      // Redux stores the error.
    }
  }

  async function handleGoogleLogin() {
    if (loading || googleLoading) return;

    setGoogleLoading(true);

    try {
      await dispatch(loginWithGoogle()).unwrap();
      navigate(destination, { replace: true });
    } catch {
      // Redux stores the error, if configured to do so.
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <main
      ref={pageRef}
      className="flex min-h-screen items-center justify-center bg-[#f4f2ed] px-4 py-10 text-[#191919]"
    >
      <section className="login-card w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5 sm:p-9">
        <Link
          to="/"
          className="mb-8 inline-block font-aldrich text-xl tracking-wide"
        >
          P.
        </Link>

        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-black/45">
          Your account
        </p>

        <h1 className="font-aldrich text-3xl">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-black/55">
          Log in to continue to Meet Pritam.
        </p>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading || googleLoading}
          className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-black/15 px-4 py-3 text-sm font-medium transition hover:bg-black/[0.03] disabled:opacity-50"
        >
          <GoogleIcon />
          {googleLoading ? "Connecting..." : "Continue with Google"}
        </button>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-black/10" />
          <span className="text-xs text-black/40">OR</span>
          <div className="h-px flex-1 bg-black/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>

              <Link
                to="/forgot-password"
                className="text-xs text-black/50 hover:text-black"
              >
                Forgot password?
              </Link>
            </div>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="flex w-full items-center justify-center rounded-xl bg-[#191919] px-4 py-3 text-sm font-medium text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-black/55">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-black underline underline-offset-4"
          >
            Register
          </Link>
        </p>
      </section>
    </main>
  );
}

function getLoginDestination(state: unknown): To {
  if (
    typeof state === "object" &&
    state !== null &&
    "from" in state &&
    typeof state.from === "object" &&
    state.from !== null &&
    "pathname" in state.from &&
    typeof state.from.pathname === "string"
  ) {
    const from = state.from as {
      pathname: string;
      search?: string;
      hash?: string;
    };

    return {
      pathname: from.pathname,
      search: from.search ?? "",
      hash: from.hash ?? "",
    };
  }

  return "/dashboard";
}

function GoogleIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  );
}
