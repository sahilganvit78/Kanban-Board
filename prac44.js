
const todo =document.getElementById("todo");
const progress =document.getElementById("progress");
const done =document.getElementById("done");
const taskInput =document.getElementById("taskInput");
const addBtn =document.getElementById("addBtn");
const todoCount=document.getElementById("todoCount");

let selected=null;

function addtask(){

  if(taskInput.value.trim()===""){
    alert("Enter the sothing ");
  }
  else{

    
    let div=document.createElement("div");
    div.setAttribute("class","task");
    div.setAttribute("draggable","true");

    div.innerHTML=taskInput.value;


    
    div.addEventListener("dragstart",function(e){
    
    selected=e.target;

    });
    console.log("counter run");
    // updateCounts()
    todo.appendChild(div);

    taskInput.value="";
  }

  console.log("done");
}


  progress.addEventListener("dragover",function(e){
      // updateCounts()

    e.preventDefault();
    console.log("Dragging over progress");
    
  });

  progress.addEventListener("drop",function(e){

    e.preventDefault();

    if(selected){

    // updateCounts()

    progress.appendChild(selected);
    selected=null;
    console.log("Dropped in progress");

    }
    

  });

  done.addEventListener("dragover",function(e){
      // updateCounts()
    e.preventDefault();
    console.log("Dragging over progress");
    
  });

  done.addEventListener("drop",function(e){

    e.preventDefault();

    if(selected){
        // updateCounts()

    done.appendChild(selected);
    selected=null;
    console.log("Dropped in progress");

    }
    

  });

  todo.addEventListener("dragover",function(e){

    //  updateCounts()
    e.preventDefault();
    console.log("Dragging over progress");
    
  });

  todo.addEventListener("drop",function(e){

    e.preventDefault();

    if(selected){
        //  updateCounts()

    todo.appendChild(selected);
    selected=null;
    console.log("Dropped in progress");

    }
    

  });

  taskInput.addEventListener("dragover",function(e){

    // updateCounts()

    e.preventDefault();
    console.log("Dragging over progress");
    
  });

  taskInput.addEventListener("drop",function(e){

    e.preventDefault();

    if(selected){
          // updateCounts()

    taskInput.value=selected.textContent ;
    let temp=taskInput.appendChild(selected);
    temp.remove();
    selected=null;
    console.log("Dropped in progress");

    }
    

  });

  const deleteitem=document.querySelector("#delete");

  
  deleteitem.addEventListener("dragover",function(e){

    e.preventDefault();

        // updateCounts()

    // deleteitem.style.display='flex';
    console.log("Dragging over progress");
    
  });

  deleteitem.addEventListener("drop",function(e){

    e.preventDefault();

    if(selected){

    
    // deleteitem.appendChild(selected);
    // deleteitem.remove();
    selected.remove();
    console.log("Dropped in progress");
    // updateCounts()

    }
    

  });
  

const  couttodo=document.getElementById("todoCount");
const  coutpro=document.getElementById("progressCount");
const coutdone=document.getElementById("doneCount");

function updateCounts() {
    couttodo.innerHTML = todo.querySelectorAll(".task").length;
    console.log(couttodo);
    coutpro.innerHTML = progress.querySelectorAll(".task").length;
    coutdone.innerHTML = done.querySelectorAll(".task").length;
}