export default function EpreuvesTable({ epreuves }) {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden">

      <div className="px-6 py-4 border-b">
        <h2 className="text-lg font-semibold">
          📂 Liste des Épreuves
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-6 py-3">Titre</th>
              <th className="px-6 py-3">Matière</th>
              <th className="px-6 py-3">Année</th>
              <th className="px-6 py-3 text-center">Télécharger</th>
            </tr>
          </thead>

          <tbody className="text-gray-600">
            {epreuves.map((e) => (
              <tr key={e.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium">{e.titre}</td>
                <td className="px-6 py-4">{e.matiere}</td>
                <td className="px-6 py-4">{e.annee}</td>
                <td className="px-6 py-4 text-center">
                  
                    <a href="{e.lien}" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"> PDF</a>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  )
}