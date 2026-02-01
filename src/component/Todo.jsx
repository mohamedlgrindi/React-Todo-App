
import  { useState ,useEffect} from 'react';
import "../style.css";


const Todo = () => {
    const [todos,setTodos]=useState([]);
    const [input,setInput]=useState("");

    const handelSubmit =()=>{
        if (!input.trim()) return;

        setTodos((t)=>[...t,{text:input,Id:Date.now()}]);
        setInput("");

       
}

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
     
        const closeTodo =(id)=>{
          setTodos(t=>t.filter(todo=>todo.Id!=id));
        }
  return (
    <div className='container'>
        <input type="text" placeholder='New todo' value={input} onChange={e=>{setInput(e.target.value)}}  />
        <button onClick={()=>handelSubmit()}>Submit</button>

        <ul className='todos-list'>
             {todos.map(todo=>(
                
                <li className='todo' key={todo.Id}>
                    <span>{todo.text}</span>
                    <button className='close' onClick={()=>(closeTodo(todo.Id))} >x</button>
                </li>
             ))}
        </ul>
    </div>
  )
}

export default Todo

