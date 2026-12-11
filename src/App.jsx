import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import AppRoutes from '@/routes/AppRoutes';
import queryClient from '@/config/queryClient';
import env from '@/config/env';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-center"
          richColors
          toastOptions={{
            style: { fontFamily: 'Plus Jakarta Sans, sans-serif' },
          }}
        />
      </BrowserRouter>
      <span className="hidden">{env.appName}</span>
    </QueryClientProvider>
  );
}
