// src/admin/components/users/UsersWorkspace.tsx
import { useCallback, useEffect, useState } from "react";

import { useAppSelector } from "../../store/store";
import { fetchUsers, setUserActive } from "../../services/adminService";
import type { AdminUser, AdminUserList } from "../../features/auth/type";

const PAGE_SIZE = 10;

type StatusFilter = "all" | "active" | "inactive";

function UsersWorkspace() {
  const currentAdminId = useAppSelector((s) => s.admin.admin?.id);

  const [data, setData] = useState<AdminUserList | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [page, setPage] = useState(0);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setError("");
      setData(
        await fetchUsers({
          search: search.trim(),
          isActive: status === "all" ? undefined : status === "active",
          skip: page * PAGE_SIZE,
          limit: PAGE_SIZE,
        })
      );
    } catch {
      setError("Could not load users.");
    }
  }, [search, status, page]);

  // Debounced so typing doesn't fire a request per keystroke.
  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  async function toggle(user: AdminUser) {
    try {
      await setUserActive(user.id, !user.is_active);
      await load();
    } catch (e: any) {
      setError(e?.response?.data?.detail ?? "Could not update user.");
    }
  }

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;

  return (
    <section>
      <header className="adm-page-header">
        <h1>Users</h1>
        <p>{data ? `${data.total} registered users` : "Registered users"}</p>
      </header>

      <div className="adm-toolbar">
        <input
          type="search"
          placeholder="Search name or email"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
        />
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as StatusFilter);
            setPage(0);
          }}
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        {/* Future: more filters (role, signup date) go here. */}
      </div>

      {error && <div className="adm-alert">{error}</div>}

      <div className="adm-panel">
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data?.users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.is_admin ? "Admin" : "User"}</td>
                  <td>
                    <span
                      className={`adm-badge ${
                        u.is_active ? "adm-badge-confirmed" : "adm-badge-rejected"
                      }`}
                    >
                      {u.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="adm-actions">
                    <button
                      className="adm-btn"
                      onClick={() => toggle(u)}
                      disabled={u.id === currentAdminId}
                    >
                      {u.is_active ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
              {data && data.users.length === 0 && (
                <tr>
                  <td colSpan={5} className="adm-empty">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="adm-pagination">
          <button
            className="adm-btn"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
          </span>
          <button
            className="adm-btn"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

export default UsersWorkspace;