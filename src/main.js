import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="todo-container">
    <h1>Трекер завдань</h1>
    <div class="input-group">
      <input type="text" id="taskInput" placeholder="Введіть нове завдання..." autocomplete="off" />
      <button id="addTaskBtn">Додати</button>
    </div>
    <ul id="taskList"></ul>
  </div>
`

const taskInput = document.getElementById('taskInput')
const addTaskBtn = document.getElementById('addTaskBtn')
const taskList = document.getElementById('taskList')

function addTask() {
    const taskText = taskInput.value.trim()

    if (taskText === '') {
        alert('Введіть текст завдання')
        return
    }

    const li = document.createElement('li')
    li.textContent = taskText
    taskList.appendChild(li)

    taskInput.value = ''
    taskInput.focus()
}

addTaskBtn.addEventListener('click', addTask)
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask()
    }
})