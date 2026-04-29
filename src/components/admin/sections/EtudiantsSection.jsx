export default function EtudiantsSection({ etudiants, onDelete, onAdd }) {
    return (                                                                                                                                          
      <div>       
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold text-gray-800">Gestion des Étudiants</h1>                                                              
          <button
            onClick={onAdd}                                                                                                                           
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
          >                                                                                                                                           
            + Ajouter un étudiant
          </button>                                                                                                                                   
        </div>    
                                                                                                                                                      
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
          <input                                                                                                                                      
            type="text"
            placeholder="Rechercher par nom ou matricule..."
            className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"                
          />                                                                                                                                          
        </div>                                                                                                                                        
                                                                                                                                                      
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">                                                                                                        
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>                                                                                                                                  
                  {['Nom Prénom', 'Matricule', 'Filière', 'Actions'].map(h => (
                    <th key={h} className={`px-6 py-3 ${h === 'Actions' ? 'text-center' : 'text-left'}`}>{h}</th>                                     
                  ))}                                                                                                                                 
                </tr>                                                                                                                                 
              </thead>                                                                                                                                
              <tbody className="text-gray-600">
                {etudiants.map(e => (
                  <tr key={e.id} className="border-t border-gray-50 hover:bg-gray-50">                                                                
                    <td className="px-6 py-4 font-medium">{e.nom}</td>
                    <td className="px-6 py-4">{e.matricule}</td>                                                                                      
                    <td className="px-6 py-4">
                      <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">{e.filiere}</span>                                    
                    </td>                                                                                                                             
                    <td className="px-6 py-4 text-center">
                      <button                                                                                                                         
                        onClick={() => { if (confirm('Supprimer cet étudiant ?')) onDelete(e.id) }}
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