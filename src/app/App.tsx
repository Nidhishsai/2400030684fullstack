import { RouterProvider } from 'react-router';
import { AuthProvider } from './context/AuthContext.jsx';
import { router } from './routes.jsx';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}