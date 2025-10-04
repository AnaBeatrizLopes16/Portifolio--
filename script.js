const sections = document.querySelectorAll('.section-atividade');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));


const toastEl = document.getElementById('toastHora');
const toast = new bootstrap.Toast(toastEl);

function atualizarHora() {
    const hora = new Date().toLocaleTimeString();
    toastEl.querySelector('.toast-body').textContent = "Hora atual: " + hora;
    toast.show();
}


atualizarHora();
setInterval(atualizarHora, 10000);