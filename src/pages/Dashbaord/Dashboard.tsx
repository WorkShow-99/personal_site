import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logoutUser } from "../../features/auth/authThunks";

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <main>
      <h1>Welcome, {user?.name}</h1>
      <p>Your Meet Pritam dashboard.</p>

      <button onClick={() => dispatch(logoutUser())}>
        Log out
      </button>
    </main>
  );
}