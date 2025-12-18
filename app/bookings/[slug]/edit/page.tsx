"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function EditArticle({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [nom, setNom] = useState("")
  const [phonenumber, setNumber] = useState("")
  const [people, setPeople] = useState("")
  const [hour, setHour] = useState("")

  useEffect(() => {
    fetch(`/api/reservations/${params.slug}`)
      .then(res => res.json())
      .then(a => {
        setNom(a.nom)
        setNumber(a.phonenumber)
        setPeople(a.people)
        setHour(a.hour)
      })
  }, [params.slug])

  async function update(e: any) {
    e.preventDefault()

    await fetch(`/api/reservations/${params.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nom,
        slug: params.slug,
        phonenumber,
        people,
        hour,
        createdAt: new Date().toISOString()
      })
    })

    router.push(`/bookings/${params.slug}`)
  }

  async function remove() {
    await fetch(`/api/reservations/${params.slug}`, { method: "DELETE" })
    router.push("/bookings/new")
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Modifier la réservation</h1>

      <form onSubmit={update} className="space-y-4">
        <input
          className="w-full border p-2"
          value={nom}
          onChange={e => setNom(e.target.value)}
        />

        <input
          className="w-full border p-2"
          value={phonenumber}
          onChange={e => setNumber(e.target.value)}
        />

        <input
          className="w-full border p-2"
          value={people}
          onChange={e => setPeople(e.target.value)}
        />

        <input
          className="w-full border p-2"
          value={hour}
          onChange={e => setHour(e.target.value)}
        />

        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-4 py-2">
            Mettre à jour
          </button>

          <button
            type="button"
            onClick={remove}
            className="bg-red-600 text-white px-4 py-2"
          >
            Supprimer
          </button>
        </div>
      </form>
    </main>
  )
}
