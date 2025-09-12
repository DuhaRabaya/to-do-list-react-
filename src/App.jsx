import { useState, useEffect } from 'react'
import './App.css'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  const [text , setText]= useState('');
  const [task , setTask]= useState(()=>{
     return JSON.parse(localStorage.getItem('tasks')) || [];
  });
  const [filter, setFilter] = useState("all"); 

  const addTask= ({text})=>{
    if(text.trim() === "") return;
    setTask([...task , {text, completed:false}]);
    setText('');
  }

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(task));
  }, [task]);

  const deleteTask= (i)=>{
    setTask(task.filter((e,ind)=>ind!==i))
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask({text}); 
    }};

  const handleToggle=(i)=>{
    const updatedTasks = [...task];
    updatedTasks[i].completed = !updatedTasks[i].completed;
    setTask(updatedTasks);
  }
  const filteredTasks = task.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true; // for "all"
  });

  return (
    <>
     <div className='container'>
        <h1>To do list</h1>
        <div className='inputContainer'>
        <input type='text' value={text} onChange={(e)=>setText(e.target.value)} placeholder='add a task' className='input' onKeyDown={handleKeyPress} ></input>
        <button className='addButton' onClick={()=>addTask({text: text})}>Add</button>
        </div>
        <div className="filterButtons">
          <button className={filter === "all" ? "active filterButton" : "filterButton"} onClick={() => setFilter("all")}>All</button>
          <button className={filter === "completed" ? "active filterButton" : "filterButton"} onClick={() => setFilter("completed")}>Completed</button>
          <button className={filter === "pending" ? "active filterButton" : "filterButton"} onClick={() => setFilter("pending")}>Pending</button>
        </div>
        <ul>
         {
          filteredTasks.map((e,i)=>(
            <li key={i} className="task">
              <div>
              <input className='checkbox' type='checkbox' onChange={()=>handleToggle(i)} checked={e.completed} ></input>
              <span className={e.completed? 'checked' : ''}>{e.text}</span>
              </div>
            <button className='deleteButton' onClick={() => deleteTask(i)}>Delete</button>
          </li>))      
         }
        </ul>
     </div>
    </>
  )
}

export default App;
