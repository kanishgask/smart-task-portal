import React, { useState, useEffect } from 'react';

function Modal({ show, onClose, onSave, task }) {
    const [title, setTitle] = useState('');
    const [status, setStatus] = useState('Pending');

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setStatus(task.status);
        } else {
            setTitle('');
            setStatus('Pending');
        }
    }, [task]);

    if (!show) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...task, title, status });
        onClose();
    };

    return (
        <div className="modal-backdrop">
            <div className="modal d-block">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <form onSubmit={handleSubmit}>
                            <div className="modal-header">
                                <h5 className="modal-title">{task ? 'Edit Task' : 'Add Task'}</h5>
                                <button type="button" className="btn-close" onClick={onClose}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label>Title</label>
                                    <input type="text" className="form-control" value={title} onChange={e => setTitle(e.target.value)} required />
                                </div>
                                <div className="mb-3">
                                    <label>Status</label>
                                    <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                                        <option>Pending</option>
                                        <option>Completed</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="submit" className="btn btn-success">Save</button>
                                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Modal;
