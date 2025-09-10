const todoForm = document.getElementById('todoForm')
const todoInput = document.getElementById('todoInput')
const todoList = document.getElementById('todoList')

let tasks = [];

todoForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    const task = {
        text: taskText,
        done: false
    };
    tasks.push(task);
    renderTasks();
    todoInput.value = '';
});
function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task.text;
        if (task.done) {
            li.style.textDecoration = 'line-through';
            li.style.opacity = '0.6';
        }

        li.addEventListener('click', () => {
            task.done = !task.done
            renderTasks()
        })

        const delBtn = document.createElement('button')
        delBtn.textContent = 'Delete'
        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            tasks.splice(index, 1)
            renderTasks()
        });
        li.appendChild(delBtn)
        todoList.appendChild(li)
    });

    document.getElementById('stats').textContent = ` 
    Total: ${tasks.length} | Completed: ${tasks.filter(t => t.done).length}`
}