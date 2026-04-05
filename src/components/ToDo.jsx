import Form from "./Form";
import { useState, useEffect } from 'react';

const ToDo = () => {
    const [mockData, setMockData] = useState([]);

    useEffect(() => {
        // fetch('http://localhost:5000/todos')
        // .then((res) => res.json())
        // .then(data => setMockData(data))
        async function fetchData() {
            try {
                const response = await fetch('http://localhost:5000/todos');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setMockData(data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        fetchData();
    }, []);

    const handleAddTask = (newTask) => {
        setMockData((prev) => [
            ...prev,
            {id: prev.length + 1, ...newTask}
        ]);
    };

    return (
        <div>
            <Form onSubmit={handleAddTask}/>
            <table>
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((item) => (
                        <tr key={item.id}>
                            <td>{item.task}</td>
                            <td>{item.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
 
export default ToDo;