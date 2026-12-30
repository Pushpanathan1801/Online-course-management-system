import React from "react";
import { Routes, Route } from "react-router-dom";

import InstructorProfilePage from "./pages/instructor/InstructorProfilePage";
import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";

// Public pages
import HomePage from "./pages/public/HomePage";
import AboutPage from "./pages/public/AboutPage";
import CoursesCatalogPage from "./pages/public/CoursesCatalogPage";
import CourseDetailsPage from "./pages/public/CourseDetailsPage";
import InstructorsPage from "./pages/public/InstructorsPage";
import ContactPage from "./pages/public/ContactPage";
import CertificateVerifyPage from "./pages/public/CertificateVerifyPage";
import VideoLanguagePage from "./pages/public/VideoLanguagePage";

// Authentication
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// Student
import StudentDashboardPage from "./pages/student/StudentDashboardPage";
import MyCoursesPage from "./pages/student/MyCoursesPage";
import LearningPlayerPage from "./pages/student/LearningPlayerPage";
import StudentQuizzesPage from "./pages/student/StudentQuizzesPage";
import QuizAttemptPage from "./pages/student/QuizAttemptPage";
import StudentAssignmentsPage from "./pages/student/StudentAssignmentsPage";
import StudentCertificatesPage from "./pages/student/StudentCertificatesPage";
import StudentProfilePage from "./pages/student/StudentProfilePage";
import StudentWishlistPage from "./pages/student/StudentWishlistPage";

// Instructor
import InstructorDashboardPage from "./pages/instructor/InstructorDashboardPage";
import InstructorCoursesPage from "./pages/instructor/InstructorCoursesPage";
import CourseEditorPage from "./pages/instructor/CourseEditorPage";
import InstructorStudentsPage from "./pages/instructor/InstructorStudentsPage";
import InstructorAssignmentsPage from "./pages/instructor/InstructorAssignmentsPage";
import InstructorQuizzesPage from "./pages/instructor/InstructorQuizzesPage";
import InstructorAnalyticsPage from "./pages/instructor/InstructorAnalyticsPage";

// Admin
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminCoursesPage from "./pages/admin/AdminCoursesPage";
import AdminCategoriesPage from "./pages/admin/AdminCategoriesPage";
import AdminEnrollmentsPage from "./pages/admin/AdminEnrollmentsPage";
import AdminPaymentsPage from "./pages/admin/AdminPaymentsPage";
import AdminCertificatesPage from "./pages/admin/AdminCertificatesPage";
import AdminSettingsPage from "./pages/admin/AdminSettingsPage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";

function App() {
  return (
    <Routes>

        {/* ================= PUBLIC ================= */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        <Route path="/courses" element={<CoursesCatalogPage />} />
        <Route path="/courses/:id" element={<CourseDetailsPage />} />
        <Route path="/instructors" element={<InstructorsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/verify-certificate"
          element={<CertificateVerifyPage />}
        />
        <Route
          path="/language-videos"
          element={<VideoLanguagePage />}
        />
      </Route>

      {/* ================= AUTH ================= */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />
      <Route
        path="/reset-password"
        element={<ResetPasswordPage />}
      />
      <Route
        path="/reset-password/:token"
        element={<ResetPasswordPage />}
      />

      {/* ================= STUDENT ================= */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/student/dashboard"
          element={<StudentDashboardPage />}
        />

        <Route
          path="/student/courses"
          element={<CoursesCatalogPage />}
        />

        <Route
          path="/student/my-courses"
          element={<MyCoursesPage />}
        />

        <Route
          path="/student/learn/:courseId"
          element={<LearningPlayerPage />}
        />

        <Route
          path="/student/quizzes"
          element={<StudentQuizzesPage />}
        />

        <Route
          path="/student/quiz/:quizId"
          element={<QuizAttemptPage />}
        />

        <Route
          path="/student/assignments"
          element={<StudentAssignmentsPage />}
        />

        <Route
          path="/student/certificates"
          element={<StudentCertificatesPage />}
        />

        <Route
          path="/student/profile"
          element={<StudentProfilePage />}
        />

        <Route
          path="/student/wishlist"
          element={<StudentWishlistPage />}
        />
      </Route>

      {/* ================= INSTRUCTOR ================= */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/instructor/dashboard"
          element={<InstructorDashboardPage />}
        />

        <Route
          path="/instructor/courses"
          element={<InstructorCoursesPage />}
        />

        <Route
          path="/instructor/courses/create"
          element={<CourseEditorPage />}
        />
        <Route
          path="/instructor/courses/new"
          element={<CourseEditorPage />}
        />
        <Route
          path="/instructor/courses/:id/edit"
          element={<CourseEditorPage />}
        />
        <Route
          path="/instructor/courses/edit/:id"
          element={<CourseEditorPage />}
        />

        <Route
         path="/instructor/profile"
        element={<InstructorProfilePage />}
        /> 

        <Route
          path="/instructor/students"
          element={<InstructorStudentsPage />}
        />

        <Route
          path="/instructor/assignments"
          element={<InstructorAssignmentsPage />}
        />

        <Route
          path="/instructor/quizzes"
          element={<InstructorQuizzesPage />}
        />

        <Route
          path="/instructor/analytics"
          element={<InstructorAnalyticsPage />}
        />
      </Route>

      {/* ================= ADMIN ================= */}
      <Route element={<DashboardLayout allowedRoles={['ADMIN']} />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboardPage />}
        />

        <Route
          path="/admin/users"
          element={<AdminUsersPage />}
        />

        <Route
          path="/admin/courses"
          element={<AdminCoursesPage />}
        />

        <Route
          path="/admin/categories"
          element={<AdminCategoriesPage />}
        />

        <Route
          path="/admin/enrollments"
          element={<AdminEnrollmentsPage />}
        />

        <Route
          path="/admin/payments"
          element={<AdminPaymentsPage />}
        />

        <Route
          path="/admin/certificates"
          element={<AdminCertificatesPage />}
        />

        <Route
          path="/admin/settings"
          element={<AdminSettingsPage />}
        />

        <Route
          path="/admin/profile"
          element={<AdminProfilePage />}
        />
      </Route>

      {/* ================= 404 ================= */}
      <Route
        path="*"
        element={
          <div style={{ padding: "40px", textAlign: "center" }}>
            <h1>404</h1>
            <p>Page not found.</p>
          </div>
        }
      />

    </Routes>
  );
}

export default App;