import {useState} from "react";

export default function Todo(){

    let [todos,setTodos]=useState(["get up"]);
    let [newTodo,setNewTodo]=useState("");


    let addnewTask=()=>{
        setTodos([...todos,newTodo]);
        setNewTodo("");
    }
    let updateTodoValue=(event)=>{
        setNewTodo(event.target.value);
    };
    return(
     <div>
     <input type="text" placeholder="add new task" value={newTodo} onChange={updateTodoValue} />
     <br></br>
     <button onClick={addnewTask}>add</button>
     <hr></hr>
     <h4>Tasks to do, Anmol</h4>
    <ul>
        {
    todos.map((todo)=>(
        <li>{todo}</li>
    ))
} 
    </ul>


     </div>

    )
}