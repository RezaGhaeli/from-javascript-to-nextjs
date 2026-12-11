import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import Navbar from './components/Navbar';
import { AuthProvider } from './components/AuthProvider';

export const metadata = {
  title: 'Todo List Maker',
  description: 'A Next.js + MongoDB todo list',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          <Navbar />
          <main className="container py-4">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
