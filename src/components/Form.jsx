import { useState } from 'react';
const Form = ({onSubmit}) => {
    const [task, setTask] = useState("");
    const [status, setStatus] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({task, status});
        setTask("");
        setStatus("");
    };

    return ( 
        <form onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Enter your task" 
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
            </select>
            <button type="submit">Add Task</button>
        </form>
     );
}
 
export default Form;