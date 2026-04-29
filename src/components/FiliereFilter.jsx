const filieres = ['Genie Logiciel', 'Marketing', 'Ingenieur', 'SWE']

export default function FiliereFilter({ selected, onChange }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        🔎 Filtrer par filière
      </h2>

    <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="w-full md:w-1/2">
          <label className="block text-gray-600 mb-2 font-medium">
            Filière
          </label>
          <select
            value={selected}
            onChange={(e) => onChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {filieres.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

         <div className="mt-6 md:mt-8">
            <button 
                type="submit"
                class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition">
                Filtrer
            </button>
        </div>
    </div>
    </div>
  )
}