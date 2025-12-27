const TodoInfo=(props)=>{
  const{
    total,
    done,
    AllTasksDeleteButton,
  }=props
  const hastTasks=total>0;
    return(
       <div className="todo__info">
        <div className="todo__total-tasks">Done{done} from {total}</div>
       {hastTasks&&(
         <button className="todo__delete-all-button" 
         type="button" 
         onClick={AllTasksDeleteButton}>
          Delete all
          </button>
       )}
      </div> 
    )
}

export default TodoInfo;