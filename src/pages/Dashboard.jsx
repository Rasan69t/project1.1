import { useState } from 'react'
import Navbar from '../components/Navbar'
import FiliereFilter from '../components/FiliereFilter'
import EpreuvesTable from '../components/EpreuvesTable'

// Données statiques (tu pourras les remplacer par un appel API plus tard)
const toutesLesEpreuves = [
  { id: 1, titre: 'CC Réseau',    matiere: 'Réseau',          annee: 2023, filiere: 'Genie Logiciel', lien: '#' },
  { id: 2, titre: 'Examen Algo',  matiere: 'Algorithme',      annee: 2022, filiere: 'Genie Logiciel', lien: '#' },
  { id: 3, titre: 'CC BD',        matiere: 'Base de Données',  annee: 2024, filiere: 'Ingenieur',      lien: '#' },
  { id: 4, titre: 'CC Marketing', matiere: 'Marketing Digital', annee: 2023, filiere: 'Marketing',     lien: '#' },
]

export default function Dashboard() {
  const [filiere, setFiliere] = useState('Genie Logiciel')

  const epreuvesFiltrees = toutesLesEpreuves.filter(
    (e) => e.filiere === filiere
  )

  return (
    <div className="font-[Poppins]">
      <Navbar />

      <section className="bg-gray-100 min-h-screen p-8">
        <h1 className="text-center text-xl font-bold text-gray-700 mb-8">
          TABLEAU DE BORD ÉTUDIANT
        </h1>

        <div className="max-w-4xl mx-auto mb-8">
          <FiliereFilter selected={filiere} onChange={setFiliere} />
        </div>

        <div className="max-w-6xl mx-auto">
          <EpreuvesTable epreuves={epreuvesFiltrees} />
        </div>
      </section>
    </div>
  )
}
