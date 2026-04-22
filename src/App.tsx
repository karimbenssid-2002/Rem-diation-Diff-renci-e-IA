import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { queryClient } from './lib/queryClient';
import Home from './routes/Home';
import Eleve from './routes/Eleve';
import Prof from './routes/Prof';

function DebugPlaceholder() {
  return <div className="p-8">Debug agent — à implémenter en Task 16.</div>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/eleve" element={<Eleve />} />
          <Route path="/prof" element={<Prof />} />
          {import.meta.env.DEV && <Route path="/debug/agent" element={<DebugPlaceholder />} />}
        </Routes>
      </BrowserRouter>
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
