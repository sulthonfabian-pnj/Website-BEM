import React, { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";

// Lazy Loaded Pages
const LandingPage = lazy(() => import("./pages/LandingPage/page"));
const SignIn = lazy(() => import("./pages/auth/SignIn"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const Users = lazy(() => import("./pages/admin/User"));
const StudentLinks = lazy(() => import("./pages/admin/StudentLinks"));
const Posts = lazy(() => import("./pages/admin/Posts"));
const PostForm = lazy(() => import("./pages/admin/PostForm"));
const PostPage = lazy(() => import("./pages/Post/PostPage"));
const PostDetailPage = lazy(() => import("./pages/Post/PostDetailPage"));
const StudentLinkPage = lazy(() => import("./pages/StudentLinks/StudentLinkPage"));
const PrestasiPage = lazy(() => import("./pages/Prestasi/PrestasiPage"));

const LayoutsOrganitation = lazy(() => import("./pages/StrukturOrganisasi/LayoutsOrganitation"));
const ProfileKabinet = lazy(() => import("./pages/StrukturOrganisasi/pages/ProfileKabinet"));
const Kemas = lazy(() => import("./pages/StrukturOrganisasi/pages/Kemahasiswaan/Kemas"));
const Bpi = lazy(() => import("./pages/StrukturOrganisasi/pages/BPI/Bpi"));
const Bendum = lazy(() => import("./pages/StrukturOrganisasi/pages/Bendum/Bendum"));
const Bpp = lazy(() => import("./pages/StrukturOrganisasi/pages/BPP/Bpp"));
const Sekertaris = lazy(() => import("./pages/StrukturOrganisasi/pages/Sekertaris/Sekertaris"));
const Rkm = lazy(() => import("./pages/StrukturOrganisasi/pages/RKM/Rkm"));
const Kominfo = lazy(() => import("./pages/StrukturOrganisasi/pages/Kominfo/Kominfo"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const LoadingSpinner = () => (
  <div className="min-h-screen bg-[#01002A] flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5399EF]" />
      <span className="text-blue-200/60 text-xs font-bold tracking-widest font-syne animate-pulse uppercase">
        Memuat Halaman...
      </span>
    </div>
  </div>
);

import PageTransition from "./components/PageTransition";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
          <Route path="/posts" element={<PageTransition><PostPage /></PageTransition>} />
          <Route path="/student-links" element={<PageTransition><StudentLinkPage /></PageTransition>} />
          <Route path="/prestasi" element={<PageTransition><PrestasiPage /></PageTransition>} />
          <Route path="/posts/:slug" element={<PageTransition><PostDetailPage /></PageTransition>} />
          <Route path="/auth/sign-in" element={<PageTransition><SignIn /></PageTransition>} />

          <Route path="/struktur-organisasi" element={<LayoutsOrganitation />}>
            <Route index element={<PageTransition><ProfileKabinet /></PageTransition>} />
            <Route path="bpi" element={<PageTransition><Bpi /></PageTransition>} />
            <Route path="bbu" element={<PageTransition><Bendum /></PageTransition>} />
            <Route path="bsu" element={<PageTransition><Sekertaris /></PageTransition>} />
            <Route path="bpp" element={<PageTransition><Bpp /></PageTransition>} />
            <Route path="bk" element={<PageTransition><Kemas /></PageTransition>} />
            <Route path="brkm" element={<PageTransition><Rkm /></PageTransition>} />
            <Route path="kominfo" element={<PageTransition><Kominfo /></PageTransition>} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route
              path="dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="users"
              element={
                <ProtectedRoute allowedRoles={["superAdmin"]}>
                  <Users />
                </ProtectedRoute>
              }
            />
            <Route
              path="student-links"
              element={
                <ProtectedRoute>
                  <StudentLinks />
                </ProtectedRoute>
              }
            />
            <Route
              path="posts"
              element={
                <ProtectedRoute>
                  <Posts />
                </ProtectedRoute>
              }
            />
            <Route
              path="posts/create"
              element={
                <ProtectedRoute>
                  <PostForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="posts/edit/:id"
              element={
                <ProtectedRoute>
                  <PostForm />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route
            path="*"
            element={
              <PageTransition>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
