/* COMPARADOR ANTES / DESPUÉS */

const comparisonRange=document.getElementById("comparisonRange");
const comparisonBefore=document.getElementById("comparisonBefore");
const comparisonDivider=document.getElementById("comparisonDivider");
const comparisonHandle=document.getElementById("comparisonHandle");

function updateComparison(){
  const value=comparisonRange.value;

  comparisonBefore.style.clipPath=`inset(0 ${100-value}% 0 0)`;
  comparisonDivider.style.left=value+"%";
  comparisonHandle.style.left=value+"%";
}

comparisonRange.addEventListener("input",updateComparison);
updateComparison();
