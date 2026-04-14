import {
  FaTachometerAlt,
  FaUsers,
  FaGlobe,
  FaMap,
  FaImage,
  FaDotCircle,
  FaSearch,
  FaFileExport,
  FaCheckSquare,
} from "react-icons/fa";

export default function Sidebar({ setPage, currentPage }) {
  const role = localStorage.getItem("role");

  const handleClick = (page) => {
    setPage(page);
  };

  const menuItem = (name, label, icon) => (
    <div
      className={`sidebar-item p-2 mb-2 rounded d-flex align-items-center ${
        currentPage === name ? "active-item" : ""
      }`}
      onClick={() => handleClick(name)}
      style={{ cursor: "pointer" }}
    >
      <span className="me-2">{icon}</span>
      {label}
    </div>
  );

  return (
    <div className="sidebar">

      <h4 className="text-center mb-4 text-white">
        🚀 DEMO
      </h4>

      {/* SUPER ADMIN */}
      {role === "SuperAdmin" && (
        <>
          {menuItem("dashboard", "Dashboard", <FaTachometerAlt />)}
          {menuItem("users", "User Accounts", <FaUsers />)}
        </>
      )}

      {/* NORMAL MENU */}
      {menuItem("language", "Language", <FaGlobe />)}
      {menuItem("country", "Country", <FaMap />)}
      {menuItem("state", "State", <FaMap />)}
      {menuItem("district", "District", <FaMap />)}
      {menuItem("image", "Image Upload", <FaImage />)}
      {menuItem("radio", "Radio Button", <FaDotCircle />)}
      {menuItem("search", "Searching", <FaSearch />)}
      {menuItem("pagination", "Pagination", <FaFileExport />)}
      {menuItem("export", "Export CSV", <FaFileExport />)}
      {menuItem("checkbox", "Checkbox", <FaCheckSquare />)}

    </div>
  );
}