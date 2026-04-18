import { RouterProvider } from 'react-router';
import { router } from './routes';
import { usePWA } from './hooks/usePWA';

export default function App() {
  usePWA();
  return <RouterProvider router={router} />;
}