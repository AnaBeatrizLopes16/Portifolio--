let comentarios = [];
const comentariosArea = document.getElementById('comentariosArea');
const form = document.getElementById('comentarioForm');


function mostrarComentarios() {
    comentariosArea.innerHTML = '';
    comentarios.forEach(comentario => {
        const div = document.createElement('div');
        div.classList.add('list-group-item', 'comentario-item');

        div.innerHTML = `
            <strong>${comentario.nome}</strong>
            <small class="text-muted">${comentario.data}</small>
            <p>${comentario.mensagem}</p>
        `;

        comentariosArea.appendChild(div);
    });
}

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;
    const data = new Date().toLocaleString();

    const novoComentario = { nome, mensagem, data };

    comentarios.push(novoComentario);
    mostrarComentarios();
    form.reset();
});