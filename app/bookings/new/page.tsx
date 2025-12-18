export default async function Home() {
  const articles = await fetch("http://localhost:3000/api/reservations", {
    cache: "no-store",
  }).then(res => res.json())

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Réservations</h1>

      <div className="grid gap-6">
        {articles.map((article: any) => (
          <a
            key={article.slug}
            href={`/bookings/${article.slug}`}
            className="block border rounded-lg p-6 hover:shadow-md transition"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {article.nom}
            </h2>

            <p className="text-gray-700 whitespace-pre-line text-lg">
              Numéro de téléphone : {article.phonenumber}
            </p>

            <p className="text-gray-700 whitespace-pre-line text-lg">
              Nombre de personnes : {article.people}
            </p>

            <p className="text-gray-700 whitespace-pre-line text-lg">
              Heure de réservation : {article.hour}
            </p>

            {article.createdAt && (
              <p className="text-gray-400 text-sm">
                Créé le : {new Date(article.createdAt).toLocaleString("fr-FR")}
              </p>
            )}
          </a>
        ))}
      </div>
    </main>
  )
}
