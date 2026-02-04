import AddTask from "./AddTask";
import TaskList from "./TaskList";
import TasksCount from "./TasksCount";
// import {useForm} from 'react-hook-form';
import {useState,useEffect} from 'react';


function ManageTask() {

  let [tasks,setTasks]=useState([]);
  let [errors,setErrors]=useState('');
  
  const handleAddNewtask=async(newTask)=>{
    console.log(newTask)
    let res=await fetch('http://localhost:3000/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(newTask)})
    let data=await res.json();
    console.log(data)
    console.log(res)
    if(res.status===201){
      setTasks([...tasks,data])
      setErrors('');
      handleReadTasks();
    }
  }
  const handleDeleteTask=async(id)=>{
    let res=await fetch(`http://localhost:3000/tasks/${id}`,{method:'DELETE'});
    let removedTask=await res.json();
    console.log(removedTask)
    if(res.status===200){
      handleReadTasks();
    }

  }
  const handleUpdateTask=()=>{

  }

  const handleReadTasks=async()=>{
    let res=await fetch('http://localhost:3000/tasks')
    let tasksData=await res.json();
    setTasks(tasksData);
  }

  useEffect(()=>{
    handleReadTasks();
  },[])
  
  return (
    <div>
      <AddTask handleAddNewtask={handleAddNewtask}/>
      <TaskList tasks={tasks} handleDeleteTask={handleDeleteTask} handleUpdateTask={handleUpdateTask}/>
      <TasksCount />
    </div>
  )
}

export default ManageTask