import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import AssessmentSection from "./AssessmentSection";
import { ToastContainer } from "react-toastify";

const Layout = () => {
  return (
    <div>
      <ToastContainer autoClose={2000} />
      <Header />
      <Outlet />
      {/* <AssessmentSection /> */}
      <Footer />
    </div>
  );
};

export default Layout;
