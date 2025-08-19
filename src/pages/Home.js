import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskCard from '../components/TaskCard';
import Modal from '../components/Modal';

function Home() {
    const [tasks, setTasks] = useState([]);
    const [modalShow, setModalShow] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:5000/api/tasks')
            .then(res => setTasks(res.data))
            .catch(err => console.log(err));
    }, []);

    const handleDelete = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const handleEdit = (task) => {
        setCurrentTask(task);
        setModalShow(true);
    };

    const handleSave = (task) => {
        if (task.id) {
            // Edit existing
            setTasks(tasks.map(t => (t.id === task.id ? task : t)));
        } else {
            // Add new
            const newTask = { ...task, id: tasks.length + 1 };
            setTasks([...tasks, newTask]);
        }
    };

    const handleAdd = () => {
        setCurrentTask(null);
        setModalShow(true);
    };

    return (
        <div>
            <h2 className="mb-3">Task List</h2>
            <button className="btn btn-success mb-3" onClick={handleAdd}>Add Task</button>
            {tasks.map(task => (
                <TaskCard key={task.id} task={task} onDelete={handleDelete} onEdit={handleEdit} />
            ))}
            <Modal show={modalShow} onClose={() => setModalShow(false)} onSave={handleSave} task={currentTask} />
        </div>
    );
}

export default Home;
