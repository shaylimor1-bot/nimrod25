import { useEffect, useState } from "react";

interface Alboms{
    id:number
    userId:number
    title:string
}
function Alboms(){
    const [alboms, setAlboms]=useState<Alboms[]>([])
    useEffect(()=>{
      async function fetchAlboms(){ 
        const response=await fetch('https://jsonplaceholder.typicode.com/albums')
        const data=await response.json()
        setAlboms(data) 
    }
    fetchAlboms() 
},[])
let albomsList=alboms.map(albom=>(
<li key={albom.id}>{albom.userId}
     {albom.title}
</li>
))
return(
    <div>
        <h1>Alboms List</h1>
        <div>
            {albomsList}
        </div>
    </div>
)
}
export default Alboms   
