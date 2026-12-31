import { useEffect, useState } from "react";
interface Todos{
    id:number
    userId:number
    title:string
    completed:boolean
}
function Todos(){
    const [todos, setTodos]=useState<Todos[]>([])
    useEffect(()=>{
        async function fetchTodos(){
            const response=await fetch
        ('https://jsonplaceholder.typicode.com/todos')
        const data=await response.json()
        setTodos(data)                                        
        }
        fetchTodos()
    },[])
    let todosList=todos.map(todo=>(
        <li key={todo.id}>
            {todo.userId}
            {todo.title}
            {todo.completed}
        </li>
    ))
    return(
        <div>
            <h1>Todos List</h1>
            <ol>
                {todosList}
          </ol>
        </div>
    )
}
export default Todos