const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

window.onload = () => {
  loadTasks();
};

function addTask(){
  if(taskInput.value.trim() === ''){
    alert('Please enter a task');
    return;
  }

  const task = {
    text: taskInput.value,
    completed: false
  };

  createTaskElement(task);
  saveTask(task);

  taskInput.value = '';
  updateCount();
}

function createTaskElement(task){
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.innerText = task.text;

  if(task.completed){
    span.classList.add('completed');
  }

  const buttonDiv = document.createElement('div');
  buttonDiv.classList.add('task-buttons');

  const completeBtn = document.createElement('button');
  completeBtn.innerText = 'Done';
  completeBtn.classList.add('complete-btn');

  completeBtn.onclick = () => {
    span.classList.toggle('completed');
    updateStorage();
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.innerText = 'Delete';
  deleteBtn.classList.add('delete-btn');

  deleteBtn.onclick = () => {
    li.remove();
    updateStorage();
    updateCount();
  };

  buttonDiv.appendChild(completeBtn);
  buttonDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttonDiv);

  taskList.appendChild(li);
}

function saveTask(task){
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks(){
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  tasks.forEach(task => {
    createTaskElement(task);
  });

  updateCount();
}

function updateStorage(){
  let tasks = [];

  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({
      text: li.querySelector('span').innerText,
      completed: li.querySelector('span').classList.contains('completed')
    });
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateCount(){
  taskCount.innerText = document.querySelectorAll('#taskList li').length;
}