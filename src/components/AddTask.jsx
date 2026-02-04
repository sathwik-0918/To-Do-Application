import { useForm } from 'react-hook-form';

function AddTask({handleAddNewtask}) {
  const {register, handleSubmit}=useForm();
  return (
    <div className="container mt-5">
      <p className="text-center text-info fs-1 mt-5">Add New Task</p>
      <form className="p-4 bg-light" onSubmit={handleSubmit(handleAddNewtask)}>
        <input type="text"  {...register("task")} className='form-control mb-3' placeholder='Whats the task?' />
        <button type="submit" className="btn btn-primary">Add Task</button>
        </form>
    </div>
  )
}

export default AddTask;