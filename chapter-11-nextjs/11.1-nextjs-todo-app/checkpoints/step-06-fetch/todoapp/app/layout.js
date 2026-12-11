import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'Todo List Maker',
  description: 'A Next.js + MongoDB todo list',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
}
