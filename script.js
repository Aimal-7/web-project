let input=document.querySelector(".input-task");
let task_button=document.querySelector(".task-button");
let task_list=document.querySelector(".task-list");

let task_Counter=0;

task_button.addEventListener("click", ()=>{
    let taskText=input.value;

    if(taskText==""){
        alert("Task is empty");
    }
    else{
        let list=document.createElement("li");
        let remove_button=document.createElement("button");
        remove_button.innerText=("X");
        list.innerText=taskText;
        remove_button.classList.add("remove-btn");
        let tickBtn = document.createElement("button");
        tickBtn.innerHTML = "&#10004;"
        tickBtn.classList.add("tick-btn");
        task_list.append(list);
        list.append(remove_button);
        list.append(tickBtn);
        input.value="";
        task_Counter++;
        let count_update=document.querySelector(".task-counter");
        count_update.innerText="Task left :"+task_Counter;
    }
});
        task_list.addEventListener("click",(event)=>{
           const btn = event.target.closest("button");
  if (!btn) return;
  const li = btn.closest("li");
  if (!li) return;

  if (btn.classList.contains("remove-btn")) {
    li.remove();
    task_Counter--;
    document.querySelector(".task-counter").innerText = "Task left :"+task_Counter;
  } else if (btn.classList.contains("tick-btn")) {
    li.classList.toggle("Done");
  }
        });
