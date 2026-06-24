import { useState } from 'react';

export default function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('Work');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAddTask({
      id: crypto.randomUUID(),
      title: title.trim(),
      priority,
      category,
      completed: false,
      createdAt: new Date().toISOString()
    });
    
    setTitle('');
  };

  return (
    <div className="glass-panel task-form">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
        <div className="input-group">
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Health">Health</option>
            <option value="Home">Home</option>
          </select>
          <button type="submit" className="btn-primary">Add Task</button>
        </div>
      </form>
    </div>
  );
}
