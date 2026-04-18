import { createBrowserRouter } from 'react-router';
import { Root } from './components/kidocare/Root';
import { HomePage } from './pages/HomePage';
import { FindNannyPage } from './pages/FindNannyPage';
import { NannyProfilePage } from './pages/NannyProfilePage';

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background pt-16">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-bold text-foreground mb-2">Page not found</h2>
        <p className="text-muted-foreground mb-6">The page you're looking for doesn't exist.</p>
        <a
          href="/"
          className="px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'find-nanny', Component: FindNannyPage },
      { path: 'nanny/:id', Component: NannyProfilePage },
      { path: '*', Component: NotFound },
    ],
  },
]);
