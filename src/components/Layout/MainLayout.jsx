import React from "react";
import { Outlet } from "react-router";
import Footer from "../ui/Footer";
import Header from "../ui/Header";

const MainLayout = () => {
  return (
    <>
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
