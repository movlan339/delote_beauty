import './style.css'
import { Fancybox } from "@fancyapps/ui/dist/fancybox/"
import "@fancyapps/ui/dist/fancybox/fancybox.css"


Fancybox.bind("[data-fancybox]", {
   // Your custom options
})

document.addEventListener('click', ({ target }) => {
   const menu = document.getElementById('menu')

   if (target.closest('#menu-open')) {
      menu.classList.replace('-right-full', 'right-0')
   }

   if (target.closest('#close-btn')) {
      menu.classList.replace('right-0', '-right-full')
   }
})