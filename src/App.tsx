import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import {  sessionExpired } from "./features/auth/authSlice";
import {loadCurrentUser} from "./features/auth/authThunks";
import { useAppDispatch } from "./store/hooks";
import SmoothScroll from "./hooks/SmoothScrolling";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleSessionExpired = () => {
      dispatch(sessionExpired());
    };

    window.addEventListener(
      "auth:session-expired",
      handleSessionExpired
    );

    dispatch(loadCurrentUser());

    return () => {
      window.removeEventListener(
        "auth:session-expired",
        handleSessionExpired
      );
    };
  }, [dispatch]);

  return (
    <SmoothScroll>
      <AppRoutes />
{/* he */}
      {/* helo  */}
    </SmoothScroll>
  );
}

export default App;