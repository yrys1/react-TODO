import Field from "./Field";
const SearchTaskForm=(props)=>{
  const{
    searchTask,
    setSearchTask,
  }=props
    return(
         <form className="todo__form"
         onSubmit={(event)=>event.preventDefault(

          
         )}>
        
       <Field
       className="todo__field"
       label="serch task"
       id="search-task"
       type="search"
       value={searchTask}
       onInput={(event)=> setSearchTask(event.target.value)}
       />

      </form>
    )
}

export default SearchTaskForm;