import "./globals.css"
import Navbar from "./components/Navbar"

export const metadata = {
  title: "Réservation Restaurant",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-white text-black">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
