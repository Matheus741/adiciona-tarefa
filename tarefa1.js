const form = document.getElementById('form-tarefa');
const input = document.getElementById('nova-tarefa'); 
const lista = document.getElementById('lista-tarefas');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const tarefaTexto = input.value.trim();
    if (tarefaTexto !== '') {
        const li = document.createElement('li');
        li.textContent = tarefaTexto;
        lista.appendChild(li);
        input.value = '';
    }
});


document.getElementById('lista-tarefas').addEventListener('click', function(event) {
        if (event.target.tagName === 'LI') {
            event.target.classList.toggle('riscado');
        }
    });


