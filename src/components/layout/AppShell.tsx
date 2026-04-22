import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function AppShell() {
  return (
    <div className="flex min-h-dvh flex-col bg-neutral-50">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
