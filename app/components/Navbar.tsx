import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="w-full border-b bg-gray-100">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          href="/"
          className="text-xl font-bold text-blue-700"
        >
          Restaurant
        </Link>

        <Link
          href="/bookings/new"
          className="text-blue-600 hover:underline"
        >
          Réservations
        </Link>
      </div>
    </nav>
  )
}
