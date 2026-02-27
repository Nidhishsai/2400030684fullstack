import { createBrowserRouter, Navigate } from 'react-router';
import { LandingPage } from './components/LandingPage.jsx';
import { LoginPage } from './components/LoginPage.jsx';
import { SignUpPage } from './components/SignUpPage.jsx';
import { DashboardLayout } from './components/DashboardLayout';
import { UserDashboard } from './components/UserDashboard';
import { ResourceListingPage } from './components/ResourceListingPage';
import { ResourceDetailPage } from './components/ResourceDetailPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';

// Placeholder components for routes not yet fully implemented
function DownloadsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-900 mb-4">My Downloads</h1>
      <p className="text-gray-600">Your downloaded resources will appear here.</p>
    </div>
  );
}

function FeedbackPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-900 mb-4">Feedback</h1>
      <p className="text-gray-600">Share your feedback about the platform.</p>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/signup',
    element: <SignUpPage />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <UserDashboard />,
      },
    ],
  },
  {
    path: '/resources',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <ResourceListingPage />,
      },
    ],
  },
  {
    path: '/resource/:id',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <ResourceDetailPage />,
      },
    ],
  },
  {
    path: '/downloads',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DownloadsPage />,
      },
    ],
  },
  {
    path: '/feedback',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <FeedbackPage />,
      },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute requireAdmin>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <AdminDashboard />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);