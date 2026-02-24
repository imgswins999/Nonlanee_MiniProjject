
function toggleDarkmode(){
  document.getElementById("toggle-darkmode")
  document.body.classList.toggle("dark-mode")

  const btn = document.getElementById("toggle-darkmode")
  if(btn.innerText == "DARK MODE"){
    btn.innerText="WHITE MODE"

  }
  else{
     btn.innerText="DARK MODE"
  }
}