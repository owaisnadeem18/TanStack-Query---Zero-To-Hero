import Header from "../ui/Header";
import Footer from "../ui/Footer";
import { Outlet } from "react-router";

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900">

      <Header />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 text-white font-bold">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;