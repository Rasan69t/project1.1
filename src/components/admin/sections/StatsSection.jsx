const CARDS = [
    { label: 'Total Étudiants',       value: '128', sub: '+12 ce mois',     color: 'text-green-500'  },                                               
    { label: 'Épreuves disponibles',  value: '47',  sub: '5 filières',      color: 'text-blue-500'   },                                               
    { label: "Connexions aujourd'hui",value: '34',  sub: 'actif maintenant', color: 'text-purple-500' },                                              
    { label: 'Téléchargements',       value: '312', sub: 'ce mois',         color: 'text-orange-500' },                                               
  ]                                                                                                                                                   
                                                                                                                                                      
  const RECENT = [                                                                                                                                    
    { nom: 'Jean Dupont',  mat: 'ETU001', fil: 'Génie Logiciel', heure: "Aujourd'hui 14h32", online: true  },
    { nom: 'Marie Kamga',  mat: 'ETU002', fil: 'Marketing',      heure: "Aujourd'hui 13h10", online: true  },                                         
    { nom: 'Paul Nkomo',   mat: 'ETU003', fil: 'Ingénierie',     heure: 'Hier 09h45',        online: false },                                         
    { nom: 'Sophie Balla', mat: 'ETU004', fil: 'SWE',            heure: 'Hier 18h20',        online: false },                                         
  ]                                                                                                                                                   
                                                                                                                                                      
  export default function StatsSection() {                                                                                                            
    return (      
      <div>                                                                                                                                           
        <h1 className="text-xl font-semibold text-gray-800 mb-6">Tableau de Bord</h1>
                                                                                                                                                      
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">                                                                                  
          {CARDS.map((c, i) => (                                                                                                                      
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">                                                        
              <p className="text-xs text-gray-500 mb-1">{c.label}</p>                                                                                 
              <p className="text-3xl font-semibold text-gray-800">{c.value}</p>
              <p className={`text-xs mt-1 ${c.color}`}>{c.sub}</p>                                                                                    
            </div>
          ))}                                                                                                                                         
        </div>    
                                                                                                                                                      
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-700">Activité récente</h2>
            <span className="text-xs text-gray-400">Dernières connexions</span>                                                                       
          </div>
          <div className="overflow-x-auto">                                                                                                           
            <table className="w-full text-sm">                                                                                                        
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>                                                                                                                                  
                  {['Étudiant', 'Matricule', 'Filière', 'Dernière connexion', 'Statut'].map(h => (
                    <th key={h} className="px-6 py-3 text-left">{h}</th>                                                                              
                  ))}                                                                                                                                 
                </tr>                                                                                                                                 
              </thead>                                                                                                                                
              <tbody className="text-gray-600">
                {RECENT.map((r, i) => (
                  <tr key={i} className="border-t border-gray-50 hover:bg-gray-50">                                                                   
                    <td className="px-6 py-4 font-medium">{r.nom}</td>
                    <td className="px-6 py-4">{r.mat}</td>                                                                                            
                    <td className="px-6 py-4">{r.fil}</td>
                    <td className="px-6 py-4">{r.heure}</td>                                                                                          
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${r.online ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>   
                        {r.online ? 'En ligne' : 'Hors ligne'}                                                                                        
                      </span>                                                                                                                         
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