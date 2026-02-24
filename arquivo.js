const form = document.querySelector('.Formulario-Fale-Conosco')
const mascara = document.querySelector('.formulario-mascara')

function mostraForm() {
    form.style.left = "50%"
    form.style.transform = "translateX(-50%)"
    mascara.style.visibility = "visible"
}

function esconderForm(){
    form.style.left = "-300%"
    form.style.transform = "translateX(0)"
    mascara.style.visibility = "hidden"
}