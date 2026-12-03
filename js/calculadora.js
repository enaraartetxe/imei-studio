/* CALCULADORA DE PRESUPUESTO */

const spaceType=document.getElementById("spaceType");
const squareMeters=document.getElementById("squareMeters");
const serviceType=document.getElementById("serviceType");
const estimatedPrice=document.getElementById("estimatedPrice");
const estimateDescription=document.getElementById("estimateDescription");

function formatCurrency(value){
  return new Intl.NumberFormat(
    currentLanguage==="es"?"es-ES":"en-GB",
    {style:"currency",currency:"EUR",maximumFractionDigits:0}
  ).format(value);
}

function calculateBudget(){
  let meters=Number(squareMeters.value);

  if(!meters||meters<10){
    estimatedPrice.textContent=currentLanguage==="es"?"Introduce al menos 10 m²":"Enter at least 10 m²";
    estimateDescription.textContent="";
    return;
  }

  if(meters>2000){
    meters=2000;
    squareMeters.value=2000;
  }

  const space=spaceType.value;
  const service=serviceType.value;

  const spaceMultiplier={
    residencial:1,
    comercial:1.2,
    oficina:1.1
  };

  const rates={
    integral:{min:150,max:200},
    reforma:{min:350,max:550},
    decoracion:{min:65,max:100},
    asesoria:{min:30,max:50}
  };

  const rate=rates[service];
  const multiplier=spaceMultiplier[space];

  let minimum=meters*rate.min*multiplier;
  let maximum=meters*rate.max*multiplier;

  if(service==="asesoria"){
    minimum=Math.max(minimum,450);
    maximum=Math.max(maximum,750);
  }

  estimatedPrice.textContent=
    formatCurrency(minimum)+" — "+formatCurrency(maximum);

  estimateDescription.textContent=
    currentLanguage==="es"
    ?`Estimación para ${meters} m² de ${space==="residencial"?"vivienda":space==="comercial"?"espacio comercial":"oficina"}.`
    :`Estimate for ${meters} m² of ${space==="residencial"?"residential space":space==="comercial"?"commercial space":"office space"}.`;
}

[spaceType,squareMeters,serviceType].forEach(element=>{
  element.addEventListener("input",calculateBudget);
  element.addEventListener("change",calculateBudget);
});
