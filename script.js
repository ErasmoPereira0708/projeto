function toogleModel() {
  const html = document.documentElement
  html.classList.toggle("light")

  //pegar a imagem
  const img = document.querySelector("#profile img")

  //Substituir aimagem
  if (html.classList.contains(`light`)) {
    img.setAttribute("src", "./assets/erasmo-light.jpg")
    img.setAttribute("alt", "Avatar 1")
  } else {
    img.setAttribute("src", "./assets/erasmo.jpg")
    img.setAttribute("alt", "Avatar 2")
  }
}
