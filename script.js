let taskList = [];
const todoInput = document.querySelector(".todo-input");
const addBtn = document.querySelector(".add-btn");
const todoDate = document.querySelector(".todo-date");
const result = document.querySelector(".result");

 
addBtn.addEventListener("click" ,() => {
  const store = {
    id: Date.now(),
    task: todoInput.value,
    date: todoDate.value,
    completed:false 

  }

  taskList = [...taskList ,store]
  render()
})

function render()  {
  const Output = taskList.map((mapping,index) => {
    return `<div>
    <span>${mapping.task} </span>
     <span>${mapping.date} </span>
     <button class="delete-btn" onclick="deleteTask(${index}) ">Delete</button>
     </div>`
  }).join("")
   result.innerHTML = Output;
}

function deleteTask(index) {
  taskList.splice(index,1)
  render()
}
