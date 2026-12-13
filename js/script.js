// Controle do menu responsivo para dispositivos móveis
const btnMenuMobile = document.getElementById('btnMenuMobile');
const navLinks = document.getElementById('navLinks');

btnMenuMobile.addEventListener('click', () => {
navLinks.classList.toggle('ativo');
            
// Alterna o ícone entre hambúrguer (☰) e fechar (✕)
if (navLinks.classList.contains('ativo')) {
    btnMenuMobile.textContent = '✕';
} else {
    btnMenuMobile.textContent = '☰';
    }
});