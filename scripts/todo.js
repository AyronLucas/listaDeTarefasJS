document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input')
    const addButton = document.getElementById('add-button')
    const todoList = document.getElementById('todo-list')

    addButton.addEventListener('click', addTodo);
    document.addEventListener('keypress', (event) => {
        if(event.key == 'Enter') {
            addTodo();
        }
    })

    function addTodo() {
        //pegar oq ta escrito no input
        const texto = todoInput.value.trim();
        //verificar se tem algo
        if(texto !== '') {
            //add na lista
            //criar elemento - <li></li>
            const li = document.createElement('li');
            li.textContent = texto;

            const deleteButton = document.createElement('button');
            deleteButton.textContent = "Deletar";
            deleteButton.className = "delete-button";
            deleteButton.addEventListener('click', () => {
                //remover o li do todolist
                todoList.removeChild(li);
            });

            li.appendChild(deleteButton);
            todoList.appendChild(li);
            todoInput.value = '';
            todoInput.focus();
        }
    }

})