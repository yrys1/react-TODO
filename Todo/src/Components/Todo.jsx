import { use, useEffect,useState } from "react";
import AddTaskForm from "./AddTaskForm";
import SearchTaskForm from "./SearchTaskForm";
import TodoInfo from "./TodoInfo";
import TodoList from "./TodoList";
const Todo=()=>{
    


    const[tasks,setTasks]=useState(()=>{
        const savedTasks= localStorage.getItem ('tasks')

        if(savedTasks){
            return JSON.parse(savedTasks)

        }

        return[
            {id:'task-1', title:'купить молоко', isDone: false},
            {id:'task-2', title:'Погладить кота', isDone: true}
    ]
    })

    const [newTaskTitle,setNewTaskTitle]=useState("");

    const[searchTask, setSearchTask]=useState("");

    const deleteAllTasks=()=>{
        const isConfirmed= confirm("Are you sure delete all tasks?")

        if(isConfirmed){
            setTasks([])
        }
    }
    const deleteTask=(taskId)=>{
        setTasks(
            tasks.filter((task)=> task.id!==taskId)
        )
    }

    const TaskComplete=(taskId, isDone)=>{
        setTasks(
            tasks.map((task)=>{
                if(task.id===taskId){
                    return{...task,isDone}
                }
                return task
            }
        )
        )
    }
   

    const addTask=()=>{
        
        if(newTaskTitle.trim().length>0){
         const newTask = {
            id: crypto?.randomUUID() ?? Date.now().toString(),
            title: newTaskTitle,
            isDone: false
    };
        setTasks([...tasks,newTask])
        setNewTaskTitle('')
        setSearchTask('')
    }};


useEffect(()=>{

localStorage.setItem('tasks', JSON.stringify(tasks))
}, [tasks])

const clearSearch=searchTask.trim().toLowerCase()
const filteredTasks=clearSearch.length>0 
? tasks.filter(({title})=>
    title.toLowerCase().includes(clearSearch)
)
:null

    
    return(
        <div className="todo">
      <h1 className="todo__title">To Do List</h1>
      <AddTaskForm 
      addTask={addTask}
      newTaskTitle={newTaskTitle}
      setNewTaskTitle={setNewTaskTitle}
      />
      <SearchTaskForm 
      searchTask={searchTask}
      setSearchTask={setSearchTask}
      />
      <TodoInfo 
      total={tasks.length}
      done={tasks.filter(({isDone})=>isDone).length}
      AllTasksDeleteButton={deleteAllTasks}
      />
     <TodoList  tasks={tasks}
     filteredTasks={filteredTasks}
     AllTasksDeleteButton={deleteTask}
     onTaskCompleteChenge={TaskComplete}/>
      
    </div>
    )
}

export default Todo;
