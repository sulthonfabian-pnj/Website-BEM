import React from "react";
import StructureSidebar from "./StructureSidebar";
import GuestLayouts from "../../components/layout/GuestLayout";
import { Outlet } from "react-router-dom";

const LayoutsOrganitation = () => {
  return (
    <GuestLayouts>
      <div className="bg-[#f8fafc] min-h-screen pt-[80px]">
        <div className="w-full max-w-[88rem] mx-auto flex pb-6">
          <StructureSidebar />

          <main className="flex-1 p-3 md:p-6">
            <div className="bg-white rounded-[2rem] border border-slate-100/80 shadow-md p-6 sm:p-8 md:p-10 min-h-[80vh]">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </GuestLayouts>
  );
};

export default LayoutsOrganitation;
