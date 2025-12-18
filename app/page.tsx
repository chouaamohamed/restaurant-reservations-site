"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { redirect } from "next/navigation"

export default function NewArticle() {
  const router = useRouter()
  const [nom, setNom] = useState("")
  const [phonenumber, setNumber] = useState("")
  const [people, setPeople] = useState("")
  const [hour, setHour] = useState("")

  async function submit(e: any) {
    e.preventDefault()
    const slug = nom.toLowerCase().replace(/\s+/g, "-")

    await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nom,
        slug,
        phonenumber,
        people,
        hour,
        createdAt: new Date().toISOString()
      })
    })

    router.push("/")
    redirect("/bookings/new")
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Réserver une table</h1>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full border p-2"
          placeholder="Nom de la personne"
          value={nom}
          onChange={e => setNom(e.target.value)}
          required
        />

        <input
          className="w-full border p-2"
          placeholder="Numéro de téléphone"
          value={phonenumber}
          onChange={e => setNumber(e.target.value)}
          required
        />

        <input
          className="w-full border p-2"
          placeholder="Nombre de personnes"
          value={people}
          onChange={e => setPeople(e.target.value)}
          required
        />

        <input
          className="w-full border p-2"
          placeholder="L'heure de réservation"
          value={hour}
          onChange={e => setHour(e.target.value)}
          required
        />
        
        <button className="bg-blue-600 text-white px-4 py-2">
          Enregistrer
        </button>

      </form>
    </main>
  )
}
