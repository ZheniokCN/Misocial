import './assets/styles/tailwind.css'
import './assets/styles/style.sass'

const headerBlock = document.querySelector("header"),
    mainBlock = document.querySelector(".blueBack").offsetHeight-60,
    arrow = document.querySelector(".arrow"),
    dark = document.querySelector(".dark-bg"),
    menu = document.querySelector(".light.menu"),
    burger  = document.querySelector(".burger")

window.addEventListener('scroll', function(e) {
    if(window.scrollY > mainBlock) {
        headerBlock.style.background = "rgba(109, 69, 225, 0.3)"
    } else {
        headerBlock.style.background = "transparent"
    }
})

burger.addEventListener("click", function () {
    menu.style.left = "0"
    dark.style.display = "block"
})

arrow.addEventListener('click', function(e) {
    window.scrollTo({ top: document.documentElement.scrollHeight * 0.33, behavior: "smooth" })
})

function cancelBurger() {
    menu.style.left = "-100%"
    dark.style.display = "none"
}
dark.addEventListener("click", cancelBurger)