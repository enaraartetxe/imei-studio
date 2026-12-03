/* FORMULARIO DE CONTACTO · ESTADO Y RENDER */

const FORMSPREE_ENDPOINT="https://formspree.io/f/xeagwwnb";
const EMAIL_REGEX=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const contactForm=document.getElementById("contactForm");
const formMessage=document.getElementById("formMessage");
const submitButton=document.getElementById("submitButton");
const submitLabel=document.getElementById("submitLabel");

let isSending=false;
let formStatus={type:null,key:null};      // type: "loading" | "success" | "error" | null
let fieldErrors={nombre:null,email:null}; // valores: clave de traducción o null

function renderFormStatus(){
  formMessage.className="form-message"+(formStatus.type?" is-"+formStatus.type:"");
  formMessage.textContent=formStatus.key
    ?translations[currentLanguage][formStatus.key]
    :"";
}

function setFormStatus(type,key){
  formStatus={type:type,key:key};
  renderFormStatus();
}

function renderFieldErrors(){
  Object.keys(fieldErrors).forEach(name=>{
    const input=document.getElementById(name);
    const errorBox=document.getElementById(name+"Error");
    const key=fieldErrors[name];

    errorBox.textContent=key?translations[currentLanguage][key]:"";
    input.closest(".field").classList.toggle("invalid",Boolean(key));

    if(key){
      input.setAttribute("aria-invalid","true");
    }else{
      input.removeAttribute("aria-invalid");
    }
  });
}

function renderSubmitState(){
  submitButton.disabled=isSending;
  submitButton.classList.toggle("is-loading",isSending);
  submitButton.setAttribute("aria-busy",String(isSending));
  contactForm.setAttribute("aria-busy",String(isSending));
  submitLabel.textContent=translations[currentLanguage][isSending?"sendingButton":"sendButton"];
}

function validateContactForm(){
  const nameInput=document.getElementById("nombre");
  const emailInput=document.getElementById("email");

  const nameValue=nameInput.value.trim();
  const emailValue=emailInput.value.trim();

  fieldErrors.nombre=nameValue?null:"errName";

  if(!emailValue){
    fieldErrors.email="errEmail";
  }else if(!EMAIL_REGEX.test(emailValue)){
    fieldErrors.email="errEmailInvalid";
  }else{
    fieldErrors.email=null;
  }

  renderFieldErrors();

  if(fieldErrors.nombre){nameInput.focus();return false;}
  if(fieldErrors.email){emailInput.focus();return false;}
  return true;
}

["nombre","email"].forEach(name=>{
  document.getElementById(name).addEventListener("input",()=>{
    if(fieldErrors[name]){
      fieldErrors[name]=null;
      renderFieldErrors();
      if(formStatus.type==="error"&&formStatus.key==="formInvalid"){
        setFormStatus(null,null);
      }
    }
  });
});

contactForm.addEventListener("submit",async event=>{
  event.preventDefault();

  if(isSending)return;

  if(!validateContactForm()){
    setFormStatus("error","formInvalid");
    return;
  }

  const formData=new FormData(contactForm);
  formData.append("idioma",currentLanguage);

  isSending=true;
  renderSubmitState();
  setFormStatus("loading","formSending");

  try{
    const response=await fetch(FORMSPREE_ENDPOINT,{
      method:"POST",
      body:formData,
      headers:{"Accept":"application/json"}
    });

    if(response.ok){
      contactForm.reset();
      fieldErrors={nombre:null,email:null};
      renderFieldErrors();
      setFormStatus("success","formSuccess");
    }else{
      setFormStatus("error","formError");
    }
  }catch(error){
    setFormStatus("error","formNetworkError");
  }finally{
    isSending=false;
    renderSubmitState();
  }
});
