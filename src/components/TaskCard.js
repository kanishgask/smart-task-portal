import React from 'react';

function TaskCard({ task, onDelete, onEdit }) {
    return (
        <div className="card mb-2 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <h5>{task.title}</h5>
                    <span className={`badge ${task.status === 'Pending' ? 'bg-warning' : 'bg-success'}`}>
                        {task.status}
                    </span>
                </div>
                <div>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => onEdit(task)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => onDelete(task.id)}>Delete</button>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;
