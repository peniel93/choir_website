import ClientNavbar from "./components/ClientNavbar";
import { prisma } from "@/lib/prisma";
import "./globals.css";

export const metadata = {
  title: "Johanan Songs",
  description: "A comprehensive Amharic song, lyrics, and choir management platform.",
};

export default async function RootLayout({ children }) {
  // Fetch dynamic background setting
  const settings = await prisma.appSettings.findFirst();
  const bgImage = settings?.backgroundImage;

  return (
    <html lang="en">
      <body style={bgImage ? { backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" } : {}}>
        <ClientNavbar />
        {children}
      </body>
    </html>
  );
}
