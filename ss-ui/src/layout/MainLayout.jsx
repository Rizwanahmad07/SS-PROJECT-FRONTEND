import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function MainLayout({ children, setPage }) {
  return (
    <div>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar setPage={setPage} />
        {children}
      </div>
    </div>
  );
}