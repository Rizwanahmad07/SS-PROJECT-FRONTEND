// import { useEffect, useState } from "react";

// export default function LanguagePage() {
//   const [languages, setLanguages] = useState([]);
//   const [name, setName] = useState("");
//   const [editId, setEditId] = useState(null);

//   const API = "https://localhost:7207/api/Language";

//   // 🔹 GET ALL
//   const getLanguages = async () => {
//     const res = await fetch(API);
//     const data = await res.json();
//     setLanguages(data);
//   };

//   useEffect(() => {
//     getLanguages();
//   }, []);

//   // 🔹 ADD
//   const handleAdd = async () => {
//     if (!name) return;

//     await fetch(API, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({ name })
//     });

//     setName("");
//     getLanguages();
//   };

//   // 🔹 DELETE
//   const handleDelete = async (id) => {
//     await fetch(`${API}/${id}`, {
//       method: "DELETE"
//     });

//     getLanguages();
//   };

//   // 🔹 EDIT CLICK
//   const handleEdit = (item) => {
//     setName(item.name);
//     setEditId(item.id);
//   };

//   // 🔹 UPDATE
//   const handleUpdate = async () => {
//     await fetch(API, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         id: editId,
//         name: name
//       })
//     });

//     setName("");
//     setEditId(null);
//     getLanguages();
//   };

//   // 🔹 RESET
//   const handleReset = () => {
//     setName("");
//     setEditId(null);
//   };

//   return (
//     <div className="container-fluid">
//       <h2 className="text-center mb-4">Manage Languages</h2>

//       {/* INPUT */}
//       <input
//         className="form-control mb-3"
//         placeholder="Enter Language"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       {/* BUTTONS */}
//       <div className="mb-3">
//         {editId ? (
//           <button className="btn btn-warning me-2" onClick={handleUpdate}>
//             Update
//           </button>
//         ) : (
//           <button className="btn btn-primary me-2" onClick={handleAdd}>
//             Add
//           </button>
//         )}

//         <button className="btn btn-secondary" onClick={handleReset}>
//           Reset
//         </button>
//       </div>

//       {/* TABLE */}
//       <table className="table table-bordered">
//         <thead className="table-light">
//           <tr>
//             <th>Id</th>
//             <th>Name</th>
//             <th style={{ width: "200px" }}>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {languages.map((item) => (
//             <tr key={item.id}>
//               <td>{item.id}</td>
//               <td>{item.name}</td>
//               <td>
//                 <button
//                   className="btn btn-warning btn-sm me-2"
//                   onClick={() => handleEdit(item)}
//                 >
//                   Edit
//                 </button>

//                 <button
//                   className="btn btn-danger btn-sm"
//                   onClick={() => handleDelete(item.id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }