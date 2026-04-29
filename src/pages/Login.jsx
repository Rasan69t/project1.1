export default function App() {
  return (
    <section className="flex flex-col items-center justify-center h-screen gap-6">
      
      {/* Overlay Sombre */}
      <div className="absolute inset-0 bg-cover ">
      {/* Contenu Principal */}
      <div className="relative w-full h-full flex justify-center items-center ">

        <form className="w-[430px]  bg-blue-100 p-8 rounded-2xl shadow-[0_50px_60px_-15px_rgba(0,0,0,0.4)] space-y-6">
          <h2 className="text-2xl font-bold text-blue-600 text-center">Connexion</h2>

          <div> 
            <label className="block text-gray-700 mb-2">Nom Prenom </label>
            <input type="text"
            className="w-full bg-blue-50 border-gray-300 border rounded-lg p-3 focus:outline-none focus:ring-2"
            placeholder="Entrer votre nom et prenom" />
          </div>

          <div> 
            <label className="block text-gray-700 mb-2">Matricule </label>
            <input type="password"
            className="w-full bg-blue-50 border-gray-300 border rounded-lg p-3 focus:outline-none focus:ring-2"
            placeholder="Entrer votre matricule" />
          </div>

          <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Se connecter
          </button>

          <div>
            <label className="block text-gray-700 mb-2 cursor-pointer">
              Se connecter en tant que
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="role" value="etudiant" defaultChecked className="form-radio text-blue-500" />
                Etudiant
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="role" value="admin "className="form-radio text-blue-500" />
                Administrateur
              </label>
            </div>
          </div>
        </form>
      </div>
      </div>
    </section>
  )
} 