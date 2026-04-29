import { useState } from 'react'

  export default function UploadModal({ filieres, onClose, onSubmit }) {
    const [titre,   setTitre]   = useState('')
    const [matiere, setMatiere] = useState('')                                                                                                        
    const [filiere, setFiliere] = useState(filieres[0]?.nom ?? '')
    const [annee,   setAnnee]   = useState('2024')                                                                                                    
    const [file,    setFile]    = useState(null)
                                                                                                                                                      
    function handleSubmit() {                                                                                                                         
      if (!titre || !matiere || !file) {
        alert('Veuillez remplir tous les champs et choisir un fichier.')                                                                              
        return                                                                                                                                        
      }
      onSubmit({ titre, matiere, filiere, annee, fichier: file.name })                                                                                
      onClose()   
    }                                                                                                                                                 
   
    return (                                                                                                                                          
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 p-6">
          <div className="flex items-center justify-between mb-5">                                                                                    
            <h2 className="text-lg font-semibold text-gray-800">Uploader une épreuve</h2>                                                             
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>                                                
          </div>                                                                                                                                      
                  
          <div className="space-y-4">                                                                                                                 
            <div> 
              <label className="block text-sm text-gray-600 mb-1">Titre de l'épreuve</label>                                                          
              <input value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex: CC Réseau"                                               
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>                                                                                                                                    
            <div> 
              <label className="block text-sm text-gray-600 mb-1">Matière</label>                                                                     
              <input value={matiere} onChange={e => setMatiere(e.target.value)} placeholder="Ex: Réseau Informatique"                                 
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />         
            </div>                                                                                                                                    
            <div className="flex gap-3">                                                                                                              
              <div className="flex-1">
                <label className="block text-sm text-gray-600 mb-1">Filière</label>
                <select value={filiere} onChange={e => setFiliere(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
                  {filieres.map(f => <option key={f.id}>{f.nom}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm text-gray-600 mb-1">Année</label>
                <select value={annee} onChange={e => setAnnee(e.target.value)}                                                                        
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
                  {['2024', '2023', '2022', '2021'].map(a => <option key={a}>{a}</option>)}                                                           
                </select>                                                                                                                             
              </div>
            </div>                                                                                                                                    
            <div> 
              <label className="block text-sm text-gray-600 mb-1">Fichier PDF</label>
              <div
                className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-blue-400 transition cursor-pointer"         
                onClick={() => document.getElementById('file-input').click()}
              >                                                                                                                                       
                <p className="text-2xl mb-1">📄</p>
                <p className="text-sm text-gray-500">Cliquer pour choisir un PDF</p>                                                                  
                <p className="text-xs text-gray-400 mt-1">PDF uniquement · max 10MB</p>                                                               
                <input type="file" id="file-input" accept=".pdf" className="hidden" onChange={e => setFile(e.target.files[0])} />                     
              </div>                                                                                                                                  
              {file && <p className="text-xs text-blue-600 mt-1">✅ {file.name}</p>}                                                                  
            </div>                                                                                                                                    
            <div className="flex gap-3 pt-2">
              <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50               
  transition">Annuler</button>                                                                                                                        
              <button onClick={handleSubmit} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium           
  transition">Uploader</button>                                                                                                                       
            </div>
          </div>
        </div>                                                                                                                                        
      </div>
    )                                                                                                                                                 
  }