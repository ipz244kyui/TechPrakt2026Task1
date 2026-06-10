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

    li.onclick = function() {
        if (this.style.textDecoration === 'line-through') {
            this.style.textDecoration = 'none'
        } else {
            this.style.textDecoration = 'line-through'
        }
    }

    taskList.appendChild(li)
    taskInput.value = ''
    taskInput.focus()
}

addTaskBtn.onclick = addTask
taskInput.onkeypress = function(e) {
    if (e.key === 'Enter') {
        addTask()
    }
}