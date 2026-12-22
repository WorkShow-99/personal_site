import { Outlet } from "react-router-dom";
import UserBottomNav from "./UserBottomNav/UserBottomNav";
import "./UserLayout.css";

export default function UserLayout() {
  return (
    <div className="user-layout">
      <main className="user-layout__content">
        <Outlet />
      </main>

      <UserBottomNav />
    </div>
  );
}