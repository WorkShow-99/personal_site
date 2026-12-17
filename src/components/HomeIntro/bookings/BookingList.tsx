// // src/admin/components/bookings/BookingList.tsx
// // One list component serves every tab: the tab just changes the `filter` prop.
// // (So AllBookings.tsx is not needed.)
// import { useEffect, useState } from "react";
// import axios from "axios";

// import { fetchBookings } from "../../../services/adminService";
// import type { AdminBookingList, BookingFilter } from "../../../features/auth/type";

// const PAGE_SIZE = 10;

// function formatDate(value?: string): string {
//   if (!value) return "—";
//   const date = new Date(value);
//   return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
// }

// function BookingList({ filter }: { filter: BookingFilter }) {
//   const [data, setData] = useState<AdminBookingList | null>(null);
//   const [page, setPage] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Back to page 1 when the tab changes.
//   useEffect(() => {
//     setPage(0);
//   }, [filter]);

//   useEffect(() => {
//     let active = true;
//     setLoading(true);
//     setError("");

//     fetchBookings({ filter, skip: page * PAGE_SIZE, limit: PAGE_SIZE })
//       .then((result) => active && setData(result))
//       .catch((err) => {
//         if (!active) return;
//         setData(null);
//         setError(
//           axios.isAxiosError(err) && err.response?.status === 404
//             ? "The GET /admin/bookings endpoint doesn't exist yet. Add admin_bookings_endpoint.py to the backend."
//             : "Could not load bookings."
//         );
//       })
//       .finally(() => active && setLoading(false));

//     return () => {
//       active = false;
//     };
//   }, [filter, page]);

//   const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;

//   if (error) return <div className="adm-alert">{error}</div>;
//   if (loading && !data) return <div className="adm-muted">Loading bookings...</div>;

//   return (
//     <div className="adm-panel">
//       <div className="adm-table-wrap">
//         <table className="adm-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>User ID</th>
//               <th>Status</th>
//               <th>Created</th>
//             </tr>
//           </thead>
//           <tbody>
//             {data?.bookings.map((b) => (
//               <tr key={b.id}>
//                 <td>#{b.id}</td>
//                 <td>{b.user_id}</td>
//                 <td>
//                   <span className={`adm-badge adm-badge-${b.status}`}>{b.status}</span>
//                 </td>
//                 <td>{formatDate(b.created_at)}</td>
//               </tr>
//             ))}
//             {data && data.bookings.length === 0 && (
//               <tr>
//                 <td colSpan={4} className="adm-empty">
//                   No {filter === "all" ? "" : filter} bookings found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <div className="adm-pagination">
//         <button
//           className="adm-btn"
//           disabled={page === 0}
//           onClick={() => setPage((p) => p - 1)}
//         >
//           Previous
//         </button>
//         <span>
//           Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
//         </span>
//         <button
//           className="adm-btn"
//           disabled={page + 1 >= totalPages}
//           onClick={() => setPage((p) => p + 1)}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }

// export default BookingList;


// src/components/HomeIntro/bookings/BookingList.tsx  (replaces my earlier version)
// import { useEffect, useState } from "react";

// import { fetchBookings } from "../../../services/adminService";
// import type { AdminBookingList } from "../../../features/auth/type";
// import type { BookingFilter } from "../../../features/auth/type"; // adjust to where BookingFilter lives
// import BookingDetailDrawer from "./BookingDetailDrawer";
// import { capitalize, formatDateTime } from "./bookingFormat";

// const PAGE_SIZE = 10;

// interface Props {
//   filter: BookingFilter;
//   onChanged?: () => void; // refresh tab counts after a status edit
// }

// interface Selected {
//   id: number;
//   edit: boolean;
// }

// function BookingList({ filter, onChanged }: Props) {
//   const [data, setData] = useState<AdminBookingList | null>(null);
//   const [page, setPage] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [reloadKey, setReloadKey] = useState(0);
//   const [selected, setSelected] = useState<Selected | null>(null);

//   useEffect(() => {
//     setPage(0);
//   }, [filter]);

//   useEffect(() => {
//     let active = true;
//     setLoading(true);
//     setError("");

//     fetchBookings({ filter, skip: page * PAGE_SIZE, limit: PAGE_SIZE })
//       .then((result) => active && setData(result as AdminBookingList))
//       .catch(() => {
//         if (!active) return;
//         setData(null);
//         setError("Could not load bookings.");
//       })
//       .finally(() => active && setLoading(false));

//     return () => {
//       active = false;
//     };
//   }, [filter, page, reloadKey]);

//   function handleUpdated() {
//     setReloadKey((k) => k + 1);
//     onChanged?.();
//   }

//   const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;

//   if (error) return <div className="adm-alert">{error}</div>;
//   if (loading && !data) return <div className="adm-muted">Loading bookings...</div>;

//   return (
//     <div className="adm-panel">
//       <div className="adm-table-wrap">
//         <table className="adm-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Guest</th>
//               <th>Type</th>
//               <th>Requested time</th>
//               <th>Duration</th>
//               <th>Status</th>
//               <th />
//             </tr>
//           </thead>
//           <tbody>
//             {data?.bookings.map((b) => {
// const editable = (b.allowed_transitions ?? []).length > 0;              return (
//                 <tr
//                   key={b.id}
//                   className="adm-row-clickable"
//                   onClick={() => setSelected({ id: b.id, edit: false })}
//                 >
//                   <td>#{b.id}</td>
//                   <td>
//                     <div>{b.user?.name ?? `User ${b.user_id}`}</div>
//                     <div className="adm-muted">{b.user?.email}</div>
//                   </td>
//                   <td>{capitalize(b.booking_type)}</td>
//                   <td>{formatDateTime(b.requested_start_at)}</td>
//                   <td>{b.duration_minutes} min</td>
//                   <td>
//                     <span className={`adm-badge adm-badge-${b.status}`}>
//                       {b.status}
//                     </span>
//                   </td>
//                   <td className="adm-actions">
//                     <button
//                       className="adm-btn"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         setSelected({ id: b.id, edit: false });
//                       }}
//                     >
//                       View
//                     </button>{" "}
//                     <button
//                       className="adm-btn"
//                       disabled={!editable}
//                       title={editable ? "Edit status" : b.edit_lock_reason ?? "Locked"}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         setSelected({ id: b.id, edit: true });
//                       }}
//                     >
//                       Edit
//                     </button>
//                   </td>
//                 </tr>
//               );
//             })}
//             {data && data.bookings.length === 0 && (
//               <tr>
//                 <td colSpan={7} className="adm-empty">
//                   No {filter === "all" ? "" : filter} bookings found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       <div className="adm-pagination">
//         <button
//           className="adm-btn"
//           disabled={page === 0}
//           onClick={() => setPage((p) => p - 1)}
//         >
//           Previous
//         </button>
//         <span>
//           Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
//         </span>
//         <button
//           className="adm-btn"
//           disabled={page + 1 >= totalPages}
//           onClick={() => setPage((p) => p + 1)}
//         >
//           Next
//         </button>
//       </div>

//       {selected && (
//         <BookingDetailDrawer
//           key={selected.id}
//           bookingId={selected.id}
//           startEditing={selected.edit}
//           onClose={() => setSelected(null)}
//           onUpdated={handleUpdated}
//         />
//       )}
//     </div>
//   );
// }

// export default BookingList;







// src/components/HomeIntro/bookings/BookingList.tsx
// Row click / View  -> details drawer
// Edit button       -> edit modal directly
import { useEffect, useState } from "react";

import { fetchBookings } from "../../../services/adminService";
import type { AdminBooking, AdminBookingList } from "../../../features/auth/type";
import type { BookingFilter } from "../../../features/auth/type"; // adjust to where BookingFilter lives
import BookingDetailDrawer from "./BookingDetailDrawer";
import BookingEditModal from "./BookingEditModal";
import { capitalize, formatDateTime } from "./bookingFormat";


import { getAllowedTransitions, getLockReason } from "./bookingRules";
// ...


const PAGE_SIZE = 10;

interface Props {
  filter: BookingFilter;
  onChanged?: () => void; // refresh tab counts after an edit
}

function BookingList({ filter, onChanged }: Props) {
  const [data, setData] = useState<AdminBookingList | null>(null);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [viewingId, setViewingId] = useState<number | null>(null);
  const [editing, setEditing] = useState<AdminBooking | null>(null);



  useEffect(() => {
    setPage(0);
  }, [filter]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetchBookings({ filter, skip: page * PAGE_SIZE, limit: PAGE_SIZE })
      .then((result) => active && setData(result as AdminBookingList))
      .catch(() => {
        if (!active) return;
        setData(null);
        setError("Could not load bookings.");
      })
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [filter, page, reloadKey]);

  function handleUpdated() {
    setReloadKey((k) => k + 1);
    onChanged?.();
  }

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 0;

  if (error) return <div className="adm-alert">{error}</div>;
  if (loading && !data) return <div className="adm-muted">Loading bookings...</div>;

  return (
    <div className="adm-panel">
      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Guest</th>
              <th>Type</th>
              <th>Requested time</th>
              <th>Duration</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {data?.bookings.map((b) => {
            //   const editable = (b.allowed_transitions ?? []).length > 0;
            const editable = getAllowedTransitions(b).length > 0;

              return (
                <tr
                  key={b.id}
                  className="adm-row-clickable"
                  onClick={() => setViewingId(b.id)}
                >
                  <td>#{b.id}</td>
                  <td>
                    <div>{b.user?.name ?? `User ${b.user_id}`}</div>
                    <div className="adm-muted">{b.user?.email}</div>
                  </td>
                  <td>{capitalize(b.booking_type)}</td>
                  <td>{formatDateTime(b.requested_start_at)}</td>
                  <td>{b.duration_minutes} min</td>
                  <td>
                    <span className={`adm-badge adm-badge-${b.status}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="adm-actions">
                    <button
                      className="adm-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setViewingId(b.id);
                      }}
                    >
                      View
                    </button>{" "}
                    <button
                      className="adm-btn"
                      disabled={!editable}
                    //   title={editable ? "Edit booking" : b.edit_lock_reason ?? "Locked"}
                    title={editable ? "Edit booking" : getLockReason(b)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditing(b);
                      }}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              );
            })}
            {data && data.bookings.length === 0 && (
              <tr>
                <td colSpan={7} className="adm-empty">
                  No {filter === "all" ? "" : filter} bookings found.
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

      {viewingId !== null && (
        <BookingDetailDrawer
          key={viewingId}
          bookingId={viewingId}
          onClose={() => setViewingId(null)}
          onUpdated={handleUpdated}
        />
      )}

      {editing && (
        <BookingEditModal
          booking={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            handleUpdated();
          }}
        />
      )}
    </div>
  );
}

export default BookingList;