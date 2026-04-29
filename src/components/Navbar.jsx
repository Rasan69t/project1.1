export default function Navbar() {
  return (
    <nav className="bg-white text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center">
          <img
            src="./src/assets/ime.png"
            alt="Logo Ecole"
            className="h-12 w-auto object-contain"
          />
        </div>

        <div className="text-lg font-medium text-black">
          <span>Bienvenue</span>
        </div>

        <div>
          
            <a href="#"
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition font-semibold text-white">
          
            Déconnexion
            </a>

        </div>

      </div>
    </nav>
  )
}