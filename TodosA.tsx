import { useEffect, useState } from "react";

interface Todos{
    id:number
    userId:number
    title:string
    completed:boolean
}
function TodosA() {
    const [todos, setTodos]=useState<Todos[]>([])
    const [loading, setLoading]=useState<boolean>(true)
    const [count, setCount]=useState(0)
    
        async function fetchTodos(){
            try{
                await new Promise((resolve)=>setTimeout(resolve, 3000))
                let url='https://jsonplaceholder.typicode.com/todos'
            
            const response=await fetch(url)
        if(!response.ok){
            throw new Error('Faild to fetch todos')
        }
        const data=await response.json()
        setTodos(data) 
        }
        catch(error){
            console.error('Error fetching todos', error)
        }
        finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        fetchTodos()
    },[count])
    let todosList=todos.map((todo:any)=>{
        return(
    <li key={todo.id}>
        {todo.userId}
        {todo.title}
        {todo.completed}
    </li>    
    )})
    return(
        <>
            <h1>Todos List</h1>
            {loading?<h1 style={{color:'blue'}}>
                Loading...</h1>:(
                    <ul style={{listStyle:'none'}}>
                        {todosList}
                    </ul>
                )}
            <button onClick={()=>setCount(count+1)}>
                press
            </button>
            <p>Count:{count}</p>
          </>  
        
    )
}
export default TodosA