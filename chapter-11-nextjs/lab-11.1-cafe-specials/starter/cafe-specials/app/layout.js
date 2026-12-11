import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export const metadata = {
  title: "Alex's Café Specials",
  description: "Today's specials at Alex's Café",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/* TODO Task 2: import the Navbar and show it here, on every page */}
        <main className="container py-4">{children}</main>
      </body>
    </html>
  );
}
