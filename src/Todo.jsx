import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
export default function Todo(){
    let [todos,settodos] = useState([{task: "sample-task", id: uuidv4()}]);
    let [newTodo,setnewTodo] = useState("");

    let addNewTask = () =>{
        //console.log("We have to add new task");
        //settodos([...todos,{task:newTodo, id:uuidv4()}]);
        settodos((prevTodos) =>{
            return [...prevTodos,{task:newTodo, id:uuidv4()}];
        });
        setnewTodo("");
    };

    let updateTodoValue = (event) =>{
        //console.log(event.target.value);
        setnewTodo(event.target.value);
    };

    let deleteTodo = (id) =>{
        let copy = todos.filter((todos)=> todos.id != id);
        settodos(copy);
    }
    return (
        <div>
            <input type="text" placeholder="add a task" value={newTodo} onChange={updateTodoValue}/>
            <button onClick={addNewTask}>Add</button>
            <br /><br />
            <hr />
            <h4>Todo List</h4>
            <ul>
                {todos.map((todos)=>(
                    <li key={todos.id}>
                        <span>{todos.task}</span>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <button onClick={() => deleteTodo(todos.id)}>delete</button>
                    
                    </li>
                ))}
            </ul>
        </div>
    );
}