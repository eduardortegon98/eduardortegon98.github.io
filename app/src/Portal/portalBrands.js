// Display names only. Product IDs, routes, assignments and stored data stay stable.
export const portalBrands={
 career:{name:'OrtCareer',description:{es:'Búsqueda de trabajo',en:'Job search'}},
 finance:{name:'OrtFinance',description:{es:'Finanzas personales',en:'Personal finances'}},
 analytics:{name:'OrtLens',description:{es:'Analítica',en:'Analytics'}},
 commercial:{name:'OrtFlow',description:{es:'Gestión comercial',en:'Commercial management'}},
 prospecting:{name:'OrtProspect',description:{es:'Prospección',en:'Prospecting'}},
 messages:{name:'OrtConnect',description:{es:'Mensajes',en:'Messages'}},
 arturito:{name:'Arturito',description:{es:'Cuidado de mascotas',en:'Pet care'}},
 websites:{name:'OrtSites',description:{es:'Sitios web',en:'Websites'}},
 assignments:{name:'OrtAccess',description:{es:'Asignación de módulos',en:'Module assignments'}},
 ortdesk_ai:{name:'OrtDesk',description:{es:'Conocimiento del negocio',en:'Business knowledge'}}
};
export const brandName=id=>portalBrands[id]?portalBrands[id].name+'.AI':'';
