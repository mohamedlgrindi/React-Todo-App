
import  { useState ,useEffect} from 'react';
import "../style.css";


const Todo = () => {
    const [todos,setTodos]=useState([]);
    const [input,setInput]=useState("");

    const handelSubmit =()=>{
        (t)=>setTodos([...t,{text:input,Id:new Date().now}]);
        setInput("");

        useEffect(()=>{
            localStorage.setItem('todos',JSON.stringify(todos));
        }
        ,[todos]);

        useEffect(()=>{
            const data=localStorage.getItem('todos');
            if(data){
                setTodos(JSON.parse(data));
            }
        }
        ,[]);
}
  return (
    <div className='container'>
        <input type="text" placeholder='New todo' value={input} onChange={e=>{setInput(e.target.value)}}  />
        <button onClick={handelSubmit}>Submit</button>

        <div className='todos-list'>
            <ul>
                
            </ul>
        </div>
    </div>
  )
}

export default Todo

