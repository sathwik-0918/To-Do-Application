
function TaskList({tasks, handleDeleteTask, handleUpdateTask  }) {
  return (
    <div className="container">
      <h1 className="display-6 text-center text-info mt-5">List of Tasks</h1>
      <table className="table text-center">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((taskObj)=>(
            <tr key={taskObj.id}>
              <td>{taskObj.id}</td>
              <td>{taskObj.task}</td>
              <td><button className="btn btn-danger" onClick={()=>handleDeleteTask(taskObj.id)}>x</button></td>
              <td><button className="btn btn-warning" onClick={()=>handleUpdateTask(taskObj)}></button></td>
            </tr>)
          )}
        </tbody>
        </table>
    </div>
  )
}

export default TaskList