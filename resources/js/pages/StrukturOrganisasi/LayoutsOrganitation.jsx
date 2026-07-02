import React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import GuestLayouts from "../../components/layout/GuestLayout";

const LayoutsOrganitation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isIndex = location.pathname === "/struktur-organisasi" || location.pathname === "/struktur-organisasi/";

  return (
    <GuestLayouts>
      <div className="w-full bg-[#f8fafc] min-h-screen">
        {!isIndex && (
          <div className="pt-28 pb-12 max-w-7xl mx-auto px-5 md:px-8">
            <div className="mb-6 flex">
              <button
                onClick={() => navigate("/struktur-organisasi")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200/80 text-slate-700 hover:text-blue-900 shadow-sm hover:shadow transition-all text-xs font-bold font-syne cursor-pointer"
              >
                <LuArrowLeft size={16} />
                KEMBALI KE STRUKTUR
              </button>
            </div>
            <Outlet />
          </div>
        )}
        {isIndex && <Outlet />}
      </div>
    </GuestLayouts>
  );
};

export default LayoutsOrganitation;
