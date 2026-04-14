import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import LanguagePage from "./components/LanguagePage";
import CountryPage from "./components/CountryPage";
import StatePage from "./components/StatePage";
import DistrictPage from "./components/DistrictPage";
import ImageUploadPage from "./components/ImageUploadPage";
import RadioButtonPage from "./components/RadioButtonPage";
import SearchingPage from "./components/SearchingPage";
import PaginationPage from "./components/PaginationPage";
import ExportCSVPage from "./components/ExportCSVPage";
import CheckboxPage from "./components/CheckboxPage";

import DashboardPage from "./components/DashboardPage";
import UserAccountsPage from "./components/UserAccountsPage";

function App() {
  const role = localStorage.getItem("role");
  const isLoggedIn = localStorage.getItem("token");

  const [page, setPage] = useState(
    isLoggedIn
      ? role === "SuperAdmin"
        ? "dashboard"
        : "language"
      : ""
  );

  return (
    <div>
      <Navbar />

      <div className="d-flex">

        {/* SIDEBAR */}
        {isLoggedIn && <Sidebar setPage={setPage} />}

        <div
          className="flex-grow-1 p-4"
          style={{
            background: "linear-gradient(to right, #eef2f3, #8e9eab)",
            minHeight: "100vh",
          }}
        >

          {/* NOT LOGGED */}
          {!isLoggedIn && (
            <div className="text-center mt-5">
              <h3>Please login to continue</h3>
            </div>
          )}

          {/* SUPER ADMIN */}
          {isLoggedIn && role === "SuperAdmin" && page === "dashboard" && <DashboardPage />}
          {isLoggedIn && role === "SuperAdmin" && page === "users" && <UserAccountsPage />}

          {/* NORMAL */}
          {isLoggedIn && page === "language" && <LanguagePage />}
          {isLoggedIn && page === "country" && <CountryPage />}
          {isLoggedIn && page === "state" && <StatePage />}
          {isLoggedIn && page === "district" && <DistrictPage />}
          {isLoggedIn && page === "image" && <ImageUploadPage />}
          {isLoggedIn && page === "radio" && <RadioButtonPage />}
          {isLoggedIn && page === "search" && <SearchingPage />}
          {isLoggedIn && page === "pagination" && <PaginationPage />}
          {isLoggedIn && page === "export" && <ExportCSVPage />}
          {isLoggedIn && page === "checkbox" && <CheckboxPage />}

        </div>
      </div>
    </div>
  );
}

export default App;