import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
export default function DefaultLayout() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Outlet />{" "}
      </main>
      <footer className="text-center py-3">© 2026 BoolMovies</footer>
    </>
  );
}
