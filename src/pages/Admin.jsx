import { useState } from 'react'
  import AdminNavbar       from '../components/admin/AdminNavbar'                                                                                     
  import AdminSidebar      from '../components/admin/AdminSidebar'                                                                                    
  import StatsSection      from '../components/admin/sections/StatsSection'
  import EpreuvesSection   from '../components/admin/sections/EpreuvesSection'                                                                        
  import FilieresSection   from '../components/admin/sections/FilieresSection'
  import EtudiantsSection  from '../components/admin/sections/EtudiantsSection'                                                                       
  import UploadModal       from '../components/admin/modals/UploadModal'
  import FiliereModal      from '../components/admin/modals/FiliereModal'                                                                             
  import EtudiantModal     from '../components/admin/modals/EtudiantModal'                                                                            
   
  const INIT_EPREUVES = [                                                                                                                             
    { id: 1, titre: 'CC Réseau',    matiere: 'Réseau',          filiere: 'Génie Logiciel', annee: '2023', fichier: 'cc_reseau_2023.pdf'    },
    { id: 2, titre: 'Examen Algo',  matiere: 'Algorithme',      filiere: 'Génie Logiciel', annee: '2022', fichier: 'examen_algo_2022.pdf'  },         
    { id: 3, titre: 'CC BD',        matiere: 'Base de Données', filiere: 'SWE',            annee: '2024', fichier: 'cc_bd_2024.pdf'        },         
  ]                                                                                                                                                   
  const INIT_FILIERES = [                                                                                                                             
    { id: 1, nom: 'Génie Logiciel', epreuves: 18, etudiants: 42 },                                                                                    
    { id: 2, nom: 'Marketing',      epreuves: 12, etudiants: 30 },                                                                                    
    { id: 3, nom: 'Ingénierie',     epreuves: 9,  etudiants: 22 },                                                                                    
    { id: 4, nom: 'SWE',            epreuves: 8,  etudiants: 34 },                                                                                    
  ]                                                                                                                                                   
  const INIT_ETUDIANTS = [
    { id: 1, nom: 'Jean Dupont',  matricule: 'ETU001', filiere: 'Génie Logiciel' },                                                                   
    { id: 2, nom: 'Marie Kamga',  matricule: 'ETU002', filiere: 'Marketing'      },                                                                   
    { id: 3, nom: 'Paul Nkomo',   matricule: 'ETU003', filiere: 'Génie Logiciel' },                                                                   
  ]                                                                                                                                                   
                                                                                                                                                      
  export default function Admin() {                                                                                                                   
    const [section,   setSection]   = useState('stats')
    const [modal,     setModal]     = useState(null)
    const [epreuves,  setEpreuves]  = useState(INIT_EPREUVES)                                                                                         
    const [filieres,  setFilieres]  = useState(INIT_FILIERES)
    const [etudiants, setEtudiants] = useState(INIT_ETUDIANTS)                                                                                        
                  
    const addEpreuve  = (data) => setEpreuves(prev => [...prev, { id: Date.now(), ...data }])                                                         
    const addFiliere  = (nom)  => setFilieres(prev => [...prev, { id: Date.now(), nom, epreuves: 0, etudiants: 0 }])
    const addEtudiant = (data) => setEtudiants(prev => [...prev, { id: Date.now(), ...data }])                                                        
                                                                                                                                                      
    const delEpreuve  = (id) => setEpreuves(prev => prev.filter(x => x.id !== id))                                                                    
    const delFiliere  = (id) => setFilieres(prev => prev.filter(x => x.id !== id))                                                                    
    const delEtudiant = (id) => setEtudiants(prev => prev.filter(x => x.id !== id))                                                                   
   
    return (                                                                                                                                          
      <div className="bg-gray-100 min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
        <AdminNavbar />                                                                                                                               
        <AdminSidebar activeSection={section} onNavigate={setSection} />
                                                                                                                                                      
        <main className="ml-52 pt-16 p-6 min-h-screen">                                                                                               
          {section === 'stats'     && <StatsSection />}
          {section === 'epreuves'  && <EpreuvesSection  epreuves={epreuves}  filieres={filieres} onDelete={delEpreuve}  onAdd={() =>                  
  setModal('upload')}   />}                                                                                                                           
          {section === 'filieres'  && <FilieresSection  filieres={filieres}                      onDelete={delFiliere}  onAdd={() =>                  
  setModal('filiere')}   />}                                                                                                                          
          {section === 'etudiants' && <EtudiantsSection etudiants={etudiants}                    onDelete={delEtudiant} onAdd={() =>
  setModal('etudiant')}  />}                                                                                                                          
        </main>   
                                                                                                                                                      
        {modal === 'upload'   && <UploadModal   filieres={filieres} onClose={() => setModal(null)} onSubmit={addEpreuve}  />}                         
        {modal === 'filiere'  && <FiliereModal              onClose={() => setModal(null)} onSubmit={addFiliere}  />}
        {modal === 'etudiant' && <EtudiantModal filieres={filieres} onClose={() => setModal(null)} onSubmit={addEtudiant} />}                         
      </div>                                                                                                                                          
    )                                                                                                                                                 
  }