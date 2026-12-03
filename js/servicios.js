/* =========================================================
   SERVICIOS Y TARIFAS · CONTENIDO DINÁMICO DESDE GOOGLE SHEETS

   Columnas obligatorias: id, servicio, descripcion, precio, activo
   Columnas opcionales de traducción (sufijo = código de idioma):
     servicio_en, descripcion_en, precio_en
   Si una celda traducida está vacía, se usa el texto base (español).
   Para añadir un idioma nuevo (por ejemplo "fr"): crea las columnas
   servicio_fr, descripcion_fr y precio_fr, y añade ese idioma al
   selector y al objeto "translations".
   ========================================================= */

const SERVICES_CSV_URL="https://docs.google.com/spreadsheets/d/e/2PACX-1vS7shlac6JUcK39rpnU97-8vMTcNwxMbt_r9j7zy_8r8ORlRZuOwWsOKn5UHOLxd1NVsQO1zYl7KmeG/pub?gid=0&single=true&output=csv";
const SERVICES_TIMEOUT_MS=12000;
const BASE_LANGUAGE="es";

const serviceList=document.getElementById("serviceList");

let servicesData=[];
let servicesState="loading"; // "loading" | "ready" | "empty" | "error" | "format"

/* Lector CSV (RFC 4180): comillas, comas y saltos de línea dentro de campos, "" como comilla escapada */

function parseCSV(text){
  const rows=[];
  let row=[];
  let field="";
  let inQuotes=false;

  if(text.charCodeAt(0)===0xFEFF)text=text.slice(1); // elimina BOM

  for(let i=0;i<text.length;i++){
    const char=text[i];

    if(inQuotes){
      if(char==='"'){
        if(text[i+1]==='"'){field+='"';i++;}
        else{inQuotes=false;}
      }else{
        field+=char;
      }
    }else if(char==='"'&&field===""){
      inQuotes=true;
    }else if(char===","){
      row.push(field);
      field="";
    }else if(char==="\n"||char==="\r"){
      if(char==="\r"&&text[i+1]==="\n")i++;
      row.push(field);
      rows.push(row);
      row=[];
      field="";
    }else{
      field+=char;
    }
  }

  if(field!==""||row.length){
    row.push(field);
    rows.push(row);
  }

  return rows;
}

/* Normaliza texto: sin acentos, minúsculas y sin espacios sobrantes */

function normalizeText(value){
  return String(value||"")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .trim()
    .toLowerCase();
}

function normalizeHeader(value){
  return normalizeText(value).replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");
}

/* Solo se muestran las filas con activo = SI (admite "si", "Sí", " SI "…) */

function isActive(value){
  return normalizeText(value)==="si";
}

/* Convierte las filas del CSV en objetos de servicio */

function rowsToServices(rows){
  const nonEmptyRows=rows.filter(row=>row.some(cell=>String(cell).trim()!==""));
  if(nonEmptyRows.length===0)return null;

  const headers=nonEmptyRows[0].map(normalizeHeader);
  const required=["servicio","activo"];
  if(!required.every(name=>headers.includes(name)))return null;

  return nonEmptyRows.slice(1).map(row=>{
    const record={};
    headers.forEach((header,index)=>{
      if(header)record[header]=String(row[index]===undefined?"":row[index]).trim();
    });
    return record;
  }).filter(record=>isActive(record.activo)&&record.servicio);
}

/* Texto en el idioma activo, con respaldo al idioma base */

function localizedField(record,field){
  if(currentLanguage!==BASE_LANGUAGE){
    const translated=record[field+"_"+currentLanguage];
    if(translated)return translated;
  }
  return record[field]||"";
}

/* Precios en euros: admite 150, 150,5, 1.200,50, 1,200.50, "€150.00" o texto libre */

function parseNumber(raw){
  let value=String(raw).replace(/eur|€|\s|\u00a0/gi,"");
  if(!/^\d[\d.,]*$/.test(value))return null;

  const hasComma=value.includes(",");
  const hasDot=value.includes(".");

  if(hasComma&&hasDot){
    const decimal=value.lastIndexOf(",")>value.lastIndexOf(".")?",":".";
    const thousands=decimal===","?".":",";
    value=value.split(thousands).join("").replace(decimal,".");
  }else if(hasComma){
    value=/^\d{1,3}(,\d{3})+$/.test(value)?value.replace(/,/g,""):value.replace(",",".");
  }else if(hasDot){
    value=/^\d{1,3}(\.\d{3})+$/.test(value)?value.replace(/\./g,""):value;
  }

  const number=Number(value);
  return Number.isFinite(number)?number:null;
}

function formatServicePrice(raw){
  const text=String(raw||"").trim();
  if(!text)return "";

  const number=parseNumber(text);
  if(number!==null){
    return new Intl.NumberFormat(
      currentLanguage==="es"?"es-ES":"en-GB",
      {style:"currency",currency:"EUR",minimumFractionDigits:0,maximumFractionDigits:2}
    ).format(number);
  }

  // Texto libre (por ejemplo "Desde 150 €/m²"): se respeta y se añade € si falta
  return /\d/.test(text)&&!/€|eur/i.test(text)?text+" €":text;
}

/* Render del bloque de servicios (se vuelve a ejecutar al cambiar de idioma) */

function createStatus(messageKey,isError){
  const t=translations[currentLanguage];
  const box=document.createElement("div");
  box.className="services-status"+(isError?" is-error":"");

  if(!isError&&servicesState==="loading"){
    const loader=document.createElement("span");
    loader.className="loader";
    loader.setAttribute("aria-hidden","true");
    box.appendChild(loader);
  }

  const text=document.createElement("p");
  text.textContent=t[messageKey];
  box.appendChild(text);

  if(isError){
    const retry=document.createElement("button");
    retry.type="button";
    retry.className="retry-btn";
    retry.textContent=t.servicesRetry;
    retry.addEventListener("click",loadServices);
    box.appendChild(retry);
  }

  return box;
}

function renderServices(){
  serviceList.replaceChildren();
  serviceList.setAttribute("aria-busy",String(servicesState==="loading"));

  if(servicesState==="loading"){
    serviceList.appendChild(createStatus("servicesLoading",false));
    return;
  }
  if(servicesState==="error"){
    serviceList.appendChild(createStatus("servicesError",true));
    return;
  }
  if(servicesState==="format"){
    serviceList.appendChild(createStatus("servicesFormatError",true));
    return;
  }
  if(servicesState==="empty"){
    serviceList.appendChild(createStatus("servicesEmpty",false));
    return;
  }

  const fragment=document.createDocumentFragment();

  servicesData.forEach((record,index)=>{
    const article=document.createElement("article");
    article.className="service";

    const number=document.createElement("small");
    number.textContent=String(index+1).padStart(2,"0");

    const content=document.createElement("div");

    const title=document.createElement("h3");
    title.textContent=localizedField(record,"servicio");
    content.appendChild(title);

    const description=localizedField(record,"descripcion");
    if(description){
      const paragraph=document.createElement("p");
      paragraph.textContent=description;
      content.appendChild(paragraph);
    }

    const price=formatServicePrice(localizedField(record,"precio"));
    if(price){
      const priceEl=document.createElement("div");
      priceEl.className="service-price";
      priceEl.textContent=price;
      content.appendChild(priceEl);
    }

    const arrow=document.createElement("span");
    arrow.className="plus";
    arrow.setAttribute("aria-hidden","true");
    arrow.textContent="↗";

    article.append(number,content,arrow);
    fragment.appendChild(article);
  });

  serviceList.appendChild(fragment);
}

/* Descarga de datos al cargar la web (y al pulsar «Reintentar») */

let servicesRequestId=0;

async function loadServices(){
  const requestId=++servicesRequestId;

  servicesState="loading";
  renderServices();

  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),SERVICES_TIMEOUT_MS);

  try{
    const response=await fetch(SERVICES_CSV_URL,{
      cache:"no-cache",
      signal:controller.signal
    });

    if(!response.ok)throw new Error("HTTP "+response.status);

    const text=await response.text();
    if(requestId!==servicesRequestId)return;

    const services=rowsToServices(parseCSV(text));

    if(services===null){
      servicesData=[];
      servicesState="format";
    }else if(services.length===0){
      servicesData=[];
      servicesState="empty";
    }else{
      servicesData=services;
      servicesState="ready";
    }
  }catch(error){
    if(requestId!==servicesRequestId)return;
    servicesData=[];
    servicesState="error";
  }finally{
    clearTimeout(timeout);
  }

  if(requestId===servicesRequestId)renderServices();
}
