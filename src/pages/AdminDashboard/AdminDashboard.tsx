// // src/pages/AdminDashboard/AdminDashboard.tsx
// import { useCallback, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import adminApi from "../../services/adminApi";
// import { useAppDispatch, useAppSelector } from "../../store/store";
// import { logoutAdmin } from "../../features/auth/adminSlice";

// import "./AdminDashboard.css";

// interface Overview {
//   total_users: number;
//   active_users: number;
//   admin_users: number;
//   total_bookings: number;
//   pending_bookings: number;
//   confirmed_bookings: number;
//   rejected_bookings: number;
//   cancelled_bookings: number;
//   expired_bookings: number;
//   over_bookings: number;
//   done_bookings: number;
// }

// interface AdminUser {
//   id: number;
//   name: string;
//   email: string;
//   is_active: boolean;
//   is_admin: boolean;
// }

// interface UserList {
//   total: number;
//   skip: number;
//   limit: number;
//   users: AdminUser[];
// }

// const PAGE_SIZE = 10;

// function AdminDashboard() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();
//   const admin = useAppSelector((state) => state.admin.admin);

//   const [overview, setOverview] = useState<Overview | null>(null);
//   const [userList, setUserList] = useState<UserList | null>(null);
//   const [search, setSearch] = useState("");
//   const [activeFilter, setActiveFilter] = useState<"all" | "true" | "false">(
//     "all"
//   );
//   const [page, setPage] = useState(0);
//   const [error, setError] = useState("");

//   const loadOverview = useCallback(async () => {
//     try {
//       const res = await adminApi.get<Overview>("/admin/overview");
//       setOverview(res.data);
//     } catch {
//       setError("Could not load overview.");
//     }
//   }, []);

//   const loadUsers = useCallback(async () => {
//     try {
//       const res = await adminApi.get<UserList>("/admin/users", {
//         params: {
//           search: search.trim() || undefined,
//           is_active: activeFilter === "all" ? undefined : activeFilter,
//           skip: page * PAGE_SIZE,
//           limit: PAGE_SIZE,
//         },
//       });
//       setUserList(res.data);
//     } catch {
//       setError("Could not load users.");
//     }
//   }, [search, activeFilter, page]);

//   useEffect(() => {
//     loadOverview();
//   }, [loadOverview]);

//   // Debounce so we don't call the API on every keystroke.
//   useEffect(() => {
//     const timer = setTimeout(loadUsers, 300);
//     return () => clearTimeout(timer);
//   }, [loadUsers]);

//   async function toggleUser(user: AdminUser) {
//     try {
//       await adminApi.patch(`/admin/users/${user.id}/status`, {
//         is_active: !user.is_active,
//       });
//       await Promise.all([loadUsers(), loadOverview()]);
//     } catch (e: any) {
//       setError(e?.response?.data?.detail ?? "Could not update user.");
//     }
//   }

//   async function handleLogout() {
//     await dispatch(logoutAdmin());
//     navigate("/admin/login", { replace: true });
//   }

//   const totalPages = userList ? Math.ceil(userList.total / PAGE_SIZE) : 0;

//   const stats: [string, number | undefined][] = [
//     ["Total users", overview?.total_users],
//     ["Active users", overview?.active_users],
//     ["Admins", overview?.admin_users],
//     ["Total bookings", overview?.total_bookings],
//     ["Pending", overview?.pending_bookings],
//     ["Confirmed", overview?.confirmed_bookings],
//     ["Done", overview?.done_bookings],
//     ["Rejected", overview?.rejected_bookings],
//     ["Cancelled", overview?.cancelled_bookings],
//     ["Expired", overview?.expired_bookings],
//   ];

//   return (
//     <div className="admin-dashboard">
//       <header className="admin-dashboard-header">
//         <div>
//           <h1>Admin Panel</h1>
//           <p>Signed in as {admin?.name} ({admin?.email})</p>
//         </div>
//         <button onClick={handleLogout}>Logout</button>
//       </header>

//       {error && <div className="admin-error">{error}</div>}

//       <section className="admin-stats">
//         {stats.map(([label, value]) => (
//           <div className="admin-stat-card" key={label}>
//             <span>{label}</span>
//             <strong>{value ?? "—"}</strong>
//           </div>
//         ))}
//       </section>

//       <section className="admin-users">
//         <h2>Users</h2>

//         <div className="admin-users-toolbar">
//           <input
//             type="search"
//             placeholder="Search name or email"
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setPage(0);
//             }}
//           />
//           <select
//             value={activeFilter}
//             onChange={(e) => {
//               setActiveFilter(e.target.value as "all" | "true" | "false");
//               setPage(0);
//             }}
//           >
//             <option value="all">All</option>
//             <option value="true">Active</option>
//             <option value="false">Inactive</option>
//           </select>
//         </div>

//         <table>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Role</th>
//               <th>Status</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {userList?.users.map((user) => (
//               <tr key={user.id}>
//                 <td>{user.id}</td>
//                 <td>{user.name}</td>
//                 <td>{user.email}</td>
//                 <td>{user.is_admin ? "Admin" : "User"}</td>
//                 <td>{user.is_active ? "Active" : "Inactive"}</td>
//                 <td>
//                   <button
//                     onClick={() => toggleUser(user)}
//                     disabled={user.id === admin?.id}
//                   >
//                     {user.is_active ? "Deactivate" : "Activate"}
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {userList && userList.users.length === 0 && (
//               <tr>
//                 <td colSpan={6}>No users found.</td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         <div className="admin-pagination">
//           <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
//             Previous
//           </button>
//           <span>
//             Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
//           </span>
//           <button
//             disabled={page + 1 >= totalPages}
//             onClick={() => setPage((p) => p + 1)}
//           >
//             Next
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default AdminDashboard;






// src/admin/pages/AdminDashboard.tsx
// The shell only owns: which main section is selected, plus logout.
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../store/store";
import { logoutAdmin } from "../../features/auth/adminSlice";

import AdminNavigation from "../../routes/AdminNavigation";
import BookingsWorkspace from "../../components/HomeIntro/bookings/BookingsWorkspace";
import UsersWorkspace from "../User/UsersWorkspace";
import AdminChatsWorkspace from "../admin/AdminChatsWorkspace";
import type { AdminSection } from "../../features/auth/type";

import "./AdminDashboard.css";

function AdminDashboard() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const admin = useAppSelector((state) => state.admin.admin);

  const [section, setSection] = useState<AdminSection>("bookings");

  async function handleLogout() {
    await dispatch(logoutAdmin());
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="adm-shell">
      <aside className="adm-sidebar">
        <div className="adm-brand">Meet Pritam</div>
        <AdminNavigation active={section} onChange={setSection} />
        <div className="adm-sidebar-footer">
          <div className="adm-admin-name">{admin?.name}</div>
          <div className="adm-admin-email">{admin?.email}</div>
          <button className="adm-btn adm-btn-ghost" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* key= remounts the workspace so the fade-in animation replays */}
      <main className="adm-main" key={section}>
        {section === "bookings" && <BookingsWorkspace />}
        {section === "users" && <UsersWorkspace />}
        {section === "chats" && <AdminChatsWorkspace />}
      </main>
    </div>
  );
}

export default AdminDashboard;