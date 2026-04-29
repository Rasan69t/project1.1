export default function EpreuvesSection({ epreuves, filieres, onDelete, onAdd }) {
    return (                                                                                                                                          
      <div>
        <div className="flex items-center justify-between mb-6">                                                                                      
          <h1 className="text-xl font-semibold text-gray-800">Gestion des Épreuves</h1>
          <button                                                                                                                                     
            onClick={onAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
          >                                                                                                                                           
            + Uploader une épreuve
          </button>                                                                                                                                   
        </div>    
                                                                                                                                                      
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4 flex flex-wrap gap-3 items-end">                                
          <div>                                                                                                                                       
            <label className="block text-xs text-gray-500 mb-1">Filière</label>                                                                       
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">              
              <option>Toutes les filières</option>                                                                                                    
              {filieres.map(f => <option key={f.id}>{f.nom}</option>)}                                                                                
            </select>                                                                                                                                 
          </div>  
          <div>                                                                                                                                       
            <label className="block text-xs text-gray-500 mb-1">Année</label>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400">
              {['Toutes les années', '2024', '2023', '2022'].map(a => <option key={a}>{a}</option>)}                                                  
            </select>                                                                                                                                 
          </div>                                                                                                                                      
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition">                                    
            Filtrer                                                                                                                                   
          </button>                                                                                                                                   
        </div>                                                                                                                                        
                  
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">                                                                                                        
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>                                                                                                                                  
                  {['Titre', 'Matière', 'Filière', 'Année', 'Fichier', 'Actions'].map(h => (
                    <th key={h} className={`px-6 py-3 ${h === 'Actions' ? 'text-center' : 'text-left'}`}>{h}</th>                                     
                  ))}
                </tr>                                                                                                                                 
              </thead>                                                                                                                                
              <tbody className="text-gray-600">
                {epreuves.map(e => (                                                                                                                  
                  <tr key={e.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{e.titre}</td>                                                                              
                    <td className="px-6 py-4">{e.matiere}</td>
                    <td className="px-6 py-4">                                                                                                        
                      <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">{e.filiere}</span>                                    
                    </td>                                                                                                                             
                    <td className="px-6 py-4">{e.annee}</td>                                                                                          
                    <td className="px-6 py-4 text-blue-600 text-xs">{e.fichier}</td>                                                                  
                    <td className="px-6 py-4 text-center">
                      <button                                                                                                                         
                        onClick={() => { if (confirm('Supprimer cette épreuve ?')) onDelete(e.id) }}
                        className="bg-red-50 hover:bg-red-100 text-red-600 text-xs px-3 py-1 rounded-lg transition"                                   
                      >                                                                                                                               
                        Supprimer                                                                                                                     
                      </button>                                                                                                                       
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )                                                                                                                                                 
  }