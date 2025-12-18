import { notFound, redirect } from "next/navigation"

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const res = await fetch(
    `http://localhost:3000/api/reservations/${slug}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    notFound()
  }

  const article = await res.json()

  async function update(formData: FormData) {
    "use server"

    await fetch(`http://localhost:3000/api/reservations/${slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...article,
        nom: formData.get("nom"),
        phonenumber: formData.get("phonenumber"),
        people: formData.get("people"),
        hour: formData.get("hour")
      }),
    })

    redirect(`/bookings/new`)
  }

  async function remove() {
    "use server"

    await fetch(`http://localhost:3000/api/reservations/${slug}`, {
      method: "DELETE",
    })

    redirect("/bookings/new")
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Modifier la réservation</h1>

      <form action={update} className="space-y-4">
        <input
          name="nom"
          placeholder="Nom de la personne"
          defaultValue={article.nom}
          className="w-full border p-2 text-xl font-bold"
        />

        <input
          name="phonenumber"
          placeholder="Numéro de téléphone"
          defaultValue={article.phonenumber}
          className="w-full border p-2 text-xl font-bold"
        />

        <input
          name="people"
          placeholder="Nombre de personnes"
          defaultValue={article.people}
          className="w-full border p-2 text-xl font-bold"
        />

        <input
          name="hour"
          placeholder="Heure de réservation"
          defaultValue={article.hour}
          className="w-full border p-2 text-xl font-bold"
        />

        <div className="flex gap-4">
          <button className="bg-blue-600 text-white px-4 py-2">
            Modifier
          </button>

          <button
            formAction={remove}
            className="bg-red-600 text-white px-4 py-2"
          >
            Supprimer
          </button>
        </div>
      </form>

      <a href="/bookings/new" className="block mt-6 text-blue-600 underline">
        ← Retour
      </a>
    </main>
  )
}
