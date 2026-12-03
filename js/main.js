function setLanguage(language){
  currentLanguage=language;
  document.documentElement.lang=language;

  document.querySelectorAll("[data-i18n]").forEach(element=>{
    const key=element.dataset.i18n;
    if(translations[language][key]){
      element.innerHTML=translations[language][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element=>{
    const key=element.dataset.i18nPlaceholder;
    if(translations[language][key]){
      element.placeholder=translations[language][key];
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach(element=>{
    const key=element.dataset.i18nTitle;
    if(translations[language][key]){
      element.setAttribute("title",translations[language][key]);
    }
  });

  [["i18nAria","[data-i18n-aria]","aria-label"],["i18nContent","[data-i18n-content]","content"]]
  .forEach(([dataKey,selector,attribute])=>{
    document.querySelectorAll(selector).forEach(element=>{
      const value=translations[language][element.dataset[dataKey]];
      if(value)element.setAttribute(attribute,value);
    });
  });

  const menuToggle=document.getElementById("menuToggle");
  const isOpen=document.getElementById("navLinks").classList.contains("open");
  menuToggle.textContent=isOpen
    ?translations[language].menuClose
    :translations[language].menuOpen;

  renderFormStatus();
  renderFieldErrors();
  renderSubmitState();
  renderServices();

  calculateBudget();

  const activeFilter=document.querySelector(".filter-btn.active");
  if(activeFilter){
    const key=activeFilter.dataset.i18n;
    activeFilter.innerHTML=translations[language][key];
  }
}

document.getElementById("languageSelect").addEventListener("change",event=>{
  setLanguage(event.target.value);
});

/* MENÚ MÓVIL */

const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");

menuToggle.addEventListener("click",()=>{
  const isOpen=navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(isOpen));
  menuToggle.textContent=isOpen
    ?translations[currentLanguage].menuClose
    :translations[currentLanguage].menuOpen;
});

navLinks.querySelectorAll("a").forEach(link=>{
  link.addEventListener("click",()=>{
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
    menuToggle.textContent=translations[currentLanguage].menuOpen;
  });
});

/* CABECERA Y EFECTOS DE DESPLAZAMIENTO */

const header=document.getElementById("header");

function updateHeader(){
  header.classList.toggle("is-scrolled",window.scrollY>36);
}

window.addEventListener("scroll",updateHeader,{passive:true});
updateHeader();

/* ANIMACIONES DE ENTRADA */

const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.08,rootMargin:"0px 0px -25px 0px"});

document.querySelectorAll(".reveal").forEach(element=>{
  revealObserver.observe(element);
});

/* AÑO AUTOMÁTICO */

document.getElementById("year").textContent=new Date().getFullYear();

/* INICIALIZACIÓN */

calculateBudget();
setLanguage("es");
loadServices();
