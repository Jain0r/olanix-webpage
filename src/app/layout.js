import "./globals.css";
import Banner from "../components/Banner";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Landing MVP",
  description: "Landing de servicios",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-white text-gray-900">
        <Banner />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}