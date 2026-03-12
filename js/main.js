

const navBtn = document.querySelector('#menu')
const navMenu = document.querySelector('[ role="menubar"]')
 navBtn.addEventListener('click', () => {
    const isExpanded = JSON.parse(navBtn.getAttribute('aria-expanded'))
    navBtn.setAttribute('aria-expanded', !isExpanded)
    navMenu.classList.toggle('hidden')
    navMenu.classList.toggle('flex')

 })