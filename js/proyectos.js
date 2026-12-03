/* =========================================================
   IMEI STUDIO · FUNCIONALIDADES E INTERACCIONES
   ========================================================= */

/* DATOS DE LOS PROYECTOS */

const projectsData = [
{
name:"Casa Ladera",
category:"residencial",
categoryEs:"Vivienda",
categoryEn:"Residential",
categoryEu:"Etxebizitza",
location:"Getxo, Bizkaia",
year:"2025",
materialsEs:"Roble natural, piedra caliza, lino y microcemento.",
materialsEn:"Natural oak, limestone, linen and microcement.",
materialsEu:"Haritz naturala, kareharria, lihoa eta mikrozementua.",
featuresEs:"145 m² · Luz natural · Espacios abiertos · Mobiliario a medida.",
featuresEn:"145 m² · Natural light · Open spaces · Bespoke furniture.",
featuresEu:"145 m² · Argi naturala · Espazio irekiak · Neurrira egindako altzariak.",
area:"145 m²",
descriptionEs:"Una vivienda concebida para conectar interior y exterior. La propuesta combina materiales naturales, una paleta cromática cálida y una distribución abierta que permite que la luz natural recorra todas las estancias.",
descriptionEn:"A home designed to connect indoor and outdoor living. Natural materials, a warm colour palette and an open layout allow daylight to flow throughout the rooms.",
descriptionEu:"Barnealdea eta kanpoaldea lotzeko pentsatutako etxebizitza. Proposamenak material naturalak, kolore-paleta beroa eta banaketa irekia uztartzen ditu, eta horri esker argi naturala gela guztietara iristen da."
},
{
name:"Bruma",
category:"comercial",
categoryEs:"Restauración",
categoryEn:"Hospitality",
categoryEu:"Ostalaritza",
location:"Bilbao",
locationEu:"Bilbo",
year:"2025",
materialsEs:"Madera oscura, piedra natural, latón envejecido y tejidos orgánicos.",
materialsEn:"Dark wood, natural stone, aged brass and organic fabrics.",
materialsEu:"Egur iluna, harri naturala, letoi zahartua eta ehun organikoak.",
featuresEs:"180 m² · Restaurante · Iluminación ambiental · Diseño a medida.",
featuresEn:"180 m² · Restaurant · Ambient lighting · Bespoke design.",
featuresEu:"180 m² · Jatetxea · Giro-argiztapena · Neurrira egindako diseinua.",
area:"180 m²",
descriptionEs:"Un restaurante donde la materialidad y la iluminación construyen una atmósfera íntima. La distribución organiza el espacio alrededor de una experiencia gastronómica pausada.",
descriptionEn:"A restaurant where materials and lighting create an intimate atmosphere. The layout organises the space around a relaxed dining experience.",
descriptionEu:"Materialek eta argiztapenak giro intimoa sortzen duten jatetxea. Banaketak lasai gozatzeko esperientzia gastronomiko baten inguruan antolatzen du espazioa."
},
{
name:"Refugio Norte",
category:"reformas",
categoryEs:"Reforma residencial",
categoryEn:"Residential renovation",
categoryEu:"Etxebizitzaren eraberritzea",
location:"San Sebastián",
locationEu:"Donostia",
year:"2024",
materialsEs:"Madera de roble, yeso mineral, textiles de lana y piedra.",
materialsEn:"Oak wood, mineral plaster, wool textiles and stone.",
materialsEu:"Haritz-egurra, igeltsu minerala, artilezko ehunak eta harria.",
featuresEs:"120 m² · Reforma integral · Nueva distribución · Suite principal.",
featuresEn:"120 m² · Full renovation · New layout · Master suite.",
featuresEu:"120 m² · Eraberritze osoa · Banaketa berria · Logela nagusia bainugelarekin.",
area:"120 m²",
descriptionEs:"La transformación de una vivienda convencional en un refugio sereno. Se reorganizan las estancias, se recupera la luz y se incorporan acabados naturales.",
descriptionEn:"The transformation of a conventional home into a peaceful retreat. Rooms are reorganised, light is restored and natural finishes are introduced.",
descriptionEu:"Ohiko etxebizitza bat babesleku lasai bihurtzea. Gelak berrantolatu, argia berreskuratu eta akabera naturalak gehitzen dira."
},
{
name:"Estudio Botánica",
category:"decoracion",
categoryEs:"Retail y decoración",
categoryEn:"Retail and styling",
categoryEu:"Denda eta apainketa",
location:"Vitoria-Gasteiz",
locationEu:"Gasteiz",
year:"2024",
materialsEs:"Madera teñida, cerámica artesanal, metal y vegetación.",
materialsEn:"Stained wood, handmade ceramics, metal and greenery.",
materialsEu:"Egur tindatua, eskuz egindako zeramika, metala eta landareak.",
featuresEs:"95 m² · Tienda · Exposición modular · Estilismo.",
featuresEn:"95 m² · Shop · Modular display · Styling.",
featuresEu:"95 m² · Denda · Erakusketa modularra · Estilismoa.",
area:"95 m²",
descriptionEs:"Un espacio comercial pensado como una extensión de la identidad de marca. El mobiliario modular y la selección de objetos convierten la tienda en una experiencia sensorial.",
descriptionEn:"A commercial space conceived as an extension of the brand identity. Modular furniture and carefully selected objects turn the shop into a sensory experience.",
descriptionEu:"Markaren nortasunaren luzapen gisa pentsatutako merkataritza-espazioa. Altzari modularrek eta objektuen hautaketak zentzumenen bidezko esperientzia bihurtzen dute denda."
},
{
name:"Apartamento 04",
category:"residencial",
categoryEs:"Vivienda",
categoryEn:"Residential",
categoryEu:"Etxebizitza",
location:"Madrid",
locationEu:"Madril",
year:"2023",
materialsEs:"Mármol travertino, roble, lino y pintura mineral.",
materialsEn:"Travertine marble, oak, linen and mineral paint.",
materialsEu:"Travertino marmola, haritza, lihoa eta pintura minerala.",
featuresEs:"90 m² · Vivienda · Renovación de acabados · Mobiliario.",
featuresEn:"90 m² · Home · Finish renovation · Furniture.",
featuresEu:"90 m² · Etxebizitza · Akaberen berritzea · Altzariak.",
area:"90 m²",
descriptionEs:"Una actualización integral de materiales, mobiliario e iluminación. La intervención busca potenciar la arquitectura original sin perder funcionalidad.",
descriptionEn:"A comprehensive update of materials, furniture and lighting. The intervention enhances the original architecture while maintaining functionality.",
descriptionEu:"Materialak, altzariak eta argiztapena osorik eguneratzea. Esku-hartzeak jatorrizko arkitektura nabarmendu nahi du, funtzionaltasuna galdu gabe."
},
{
name:"Numa",
category:"comercial",
categoryEs:"Espacio de trabajo",
categoryEn:"Workspace",
categoryEu:"Lantokia",
location:"Bilbao",
locationEu:"Bilbo",
year:"2022",
materialsEs:"Madera de fresno, vidrio, metal lacado y tejidos acústicos.",
materialsEn:"Ash wood, glass, lacquered metal and acoustic fabrics.",
materialsEu:"Lizar-egurra, beira, metal lakatua eta ehun akustikoak.",
featuresEs:"210 m² · Oficina · Zonas colaborativas · Salas privadas.",
featuresEn:"210 m² · Office · Collaborative areas · Private rooms.",
featuresEu:"210 m² · Bulegoa · Lankidetzarako guneak · Gela pribatuak.",
area:"210 m²",
descriptionEs:"Un espacio de trabajo flexible que combina zonas colaborativas y áreas de concentración. La materialidad aporta calidez sin renunciar a una imagen contemporánea.",
descriptionEn:"A flexible workplace combining collaborative zones and quiet areas. The material palette brings warmth without compromising its contemporary identity.",
descriptionEu:"Lankidetzarako guneak eta kontzentratzeko eremuak uztartzen dituen lantoki malgua. Materialek berotasuna ematen dute, irudi garaikideari uko egin gabe."
}
];

/* FILTROS DE PROYECTOS */

const filterButtons=document.querySelectorAll(".filter-btn");
const projectCards=document.querySelectorAll(".project");

filterButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    filterButtons.forEach(btn=>btn.classList.remove("active"));
    button.classList.add("active");

    const filter=button.dataset.filter;

    projectCards.forEach(card=>{
      const matches=filter==="all"||card.dataset.category===filter;
      card.classList.toggle("hidden",!matches);
    });
  });
});

/* GALERÍA INTERACTIVA */

const projectModal=document.getElementById("projectModal");
const modalContent=document.querySelector(".modal-content");
const modalClose=document.getElementById("modalClose");

const galleryContent=[
  [
    '<rect width="800" height="650" fill="#dec9af"/><rect x="480" y="60" width="240" height="340" fill="#8faca5"/><rect x="100" y="340" width="480" height="150" rx="20" fill="#855886"/><path d="M0 470H800V650H0Z" fill="#b98d56"/><circle cx="180" cy="150" r="75" fill="#d6d6dd"/>',
    '<rect width="800" height="650" fill="#d5bb9b"/><rect x="120" y="100" width="560" height="390" fill="#e2d0b9"/><path d="M120 100H680V490H120Z" fill="#a4bbb6"/><rect x="200" y="360" width="390" height="120" fill="#b6884e"/>'
  ],
  [
    '<rect width="800" height="650" fill="#b6884f"/><rect x="65" y="70" width="670" height="330" fill="#d4b998"/><path d="M0 440H800V650H0Z" fill="#5b3c5c"/><ellipse cx="400" cy="415" rx="205" ry="48" fill="#c19b6b"/>',
    '<rect width="800" height="650" fill="#cdad85"/><path d="M0 430H800V650H0Z" fill="#5b3c5c"/><circle cx="400" cy="180" r="100" fill="#ee7b30"/><rect x="180" y="330" width="440" height="140" fill="#906b3c"/>'
  ],
  [
    '<rect width="800" height="800" fill="#dec9b0"/><rect x="500" y="80" width="210" height="370" fill="#95b0aa"/><rect x="110" y="410" width="570" height="210" fill="#9b699c"/>',
    '<rect width="800" height="800" fill="#d6bd9d"/><rect x="80" y="80" width="640" height="480" fill="#ceb08a"/><rect x="160" y="400" width="480" height="160" fill="#bb915c"/>'
  ],
  [
    '<rect width="800" height="650" fill="#d4d4dc"/><rect x="90" y="100" width="620" height="420" fill="#d7bfa0"/><path d="M120 240H680M120 350H680" stroke="#587770" stroke-width="8"/>',
    '<rect width="800" height="650" fill="#dcc6aa"/><rect x="120" y="130" width="560" height="340" fill="#a77ba8"/><circle cx="270" cy="240" r="70" fill="#63857d"/>'
  ],
  [
    '<rect width="800" height="650" fill="#ceced6"/><rect x="430" y="60" width="280" height="350" fill="#94b0a9"/><rect x="80" y="330" width="470" height="155" fill="#be9461"/>',
    '<rect width="800" height="650" fill="#d6bd9d"/><rect x="100" y="100" width="600" height="360" fill="#afc3be"/><path d="M0 450H800V650H0Z" fill="#ba8f59"/>'
  ],
  [
    '<rect width="800" height="650" fill="#decab1"/><rect x="75" y="65" width="650" height="340" fill="#afc3be"/><path d="M0 460H800V650H0Z" fill="#a37944"/>',
    '<rect width="800" height="650" fill="#c5a174"/><rect x="150" y="150" width="500" height="300" fill="#63857d"/><circle cx="400" cy="135" r="70" fill="#f4a56f"/>'
  ]
];

function openProject(index){
  const project=projectsData[index];
  if(!project)return;

  const suffix={es:"Es",en:"En",eu:"Eu"}[currentLanguage];

  document.getElementById("modalCategory").textContent=
    project["category"+suffix];

  document.getElementById("modalTitle").textContent=project.name;
  document.getElementById("modalLocation").textContent=
    ((currentLanguage==="eu"&&project.locationEu)||project.location)+" · "+project.year;

  document.getElementById("modalMaterials").textContent=
    project["materials"+suffix];

  document.getElementById("modalFeatures").textContent=
    project["features"+suffix];

  document.getElementById("modalArea").textContent=project.area;

  document.getElementById("modalDescription").textContent=
    project["description"+suffix];

  const gallery=document.getElementById("modalGallery");
  gallery.innerHTML="";

  galleryContent[index].forEach((art,indexArt)=>{
    const wrapper=document.createElement("div");
    wrapper.className="modal-gallery-item";
    wrapper.innerHTML=`
      <svg viewBox="0 0 800 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        ${art}
      </svg>
    `;
    gallery.appendChild(wrapper);
  });

  projectModal.classList.add("open");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

projectCards.forEach(card=>{
  card.addEventListener("click",()=>{
    openProject(Number(card.dataset.project));
  });

  card.setAttribute("tabindex","0");
  card.setAttribute("role","button");

  card.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){
      event.preventDefault();
      openProject(Number(card.dataset.project));
    }
  });
});

function closeProject(){
  projectModal.classList.remove("open");
  document.body.classList.remove("modal-open");
}

modalClose.addEventListener("click",closeProject);

projectModal.addEventListener("click",event=>{
  if(event.target===projectModal)closeProject();
});

document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&projectModal.classList.contains("open")){
    closeProject();
  }
});
