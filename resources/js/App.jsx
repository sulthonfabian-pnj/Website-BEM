import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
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
const KetumWaketum = lazy(() => import("./pages/StrukturOrganisasi/pages/Ketum&Wakil/KetumWaketum"));
const Bpi = lazy(() => import("./pages/StrukturOrganisasi/pages/BPI/Bpi"));
const Bendum = lazy(() => import("./pages/StrukturOrganisasi/pages/Bendum/Bendum"));
const Bpp = lazy(() => import("./pages/StrukturOrganisasi/pages/BPP/Bpp"));
const Sekertaris = lazy(() => import("./pages/StrukturOrganisasi/pages/Sekertaris/Sekertaris"));
const Rkm = lazy(() => import("./pages/StrukturOrganisasi/pages/RKM/Rkm"));
const Kominfo = lazy(() => import("./pages/StrukturOrganisasi/pages/Kominfo/Kominfo"));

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

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/posts" element={<PostPage />} />
          <Route path="/student-links" element={<StudentLinkPage />} />
          <Route path="/prestasi" element={<PrestasiPage />} />
          <Route path="/posts/:slug" element={<PostDetailPage />} />
          <Route path="/auth/sign-in" element={<SignIn />} />

          <Route path="/struktur-organisasi" element={<LayoutsOrganitation />}>
            <Route index element={<ProfileKabinet />} />
            <Route path="pimpinan" element={<KetumWaketum />} />
            <Route path="bpi" element={<Bpi />} />
            <Route path="bbu" element={<Bendum />} />
            <Route path="bsu" element={<Sekertaris />} />
            <Route path="bpp" element={<Bpp />} />
            <Route path="bk" element={<Kemas />} />
            <Route path="brkm" element={<Rkm />} />
            <Route path="kominfo" element={<Kominfo />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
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
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
