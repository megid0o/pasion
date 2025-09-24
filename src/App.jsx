// App.jsx
import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Figure out what doing with life", completed: false },
    { id: 2, text: "Walk the dog", completed: false },
    { id: 3, text: "About to be re-ordered", completed: false }
  ])
  
  const [newTaskText, setNewTaskText] = useState("")
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editingText, setEditingText] = useState("")

  // Добавление новой задачи
  const addTask = () => {
    if (newTaskText.trim() === "") return
    
    const newTask = {
      id: Date.now(),
      text: newTaskText,
      completed: false
    }
    
    setTasks([...tasks, newTask])
    setNewTaskText("")
  }

  // Удаление задачи
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Переключение статуса выполнения
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // Начало редактирования
  const startEditing = (task) => {
    setEditingTaskId(task.id)
    setEditingText(task.text)
  }

  // Сохранение изменений
  const saveEdit = () => {
    if (editingText.trim() === "") return
    
    setTasks(tasks.map(task => 
      task.id === editingTaskId ? { ...task, text: editingText } : task
    ))
    
    setEditingTaskId(null)
    setEditingText("")
  }

  // Отмена редактирования
  const cancelEdit = () => {
    setEditingTaskId(null)
    setEditingText("")
  }

  // Обработка нажатия Enter при добавлении задачи
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  // Обработка нажатия Enter при редактировании
  const handleEditKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveEdit()
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  return (
    <div className="todo-container">
      <h1>To-Do List</h1>
      
      {/* Форма добавления новой задачи */}
      <div className="add-task">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Добавить новую задачу..."
          className="task-input"
        />
        <button onClick={addTask} className="add-button">
          Добавить
        </button>
      </div>

      {/* Список задач */}
      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            {/* Чекбокс выполнения */}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="checkbox"
            />
            
            {/* Режим редактирования или отображения */}
            {editingTaskId === task.id ? (
              <div className="edit-mode">
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyPress={handleEditKeyPress}
                  className="edit-input"
                  autoFocus
                />
                <button onClick={saveEdit} className="save-button">✓</button>
                <button onClick={cancelEdit} className="cancel-button">✕</button>
              </div>
            ) : (
              <div className="view-mode">
                <span 
                  className="task-text"
                  onDoubleClick={() => startEditing(task)}
                >
                  {task.text}
                </span>
                <div className="task-actions">
                  <button 
                    onClick={() => startEditing(task)}
                    className="edit-button"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="delete-button"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {/* Статистика */}
      <div className="stats">
        Всего задач: {tasks.length} | 
        Выполнено: {tasks.filter(task => task.completed).length} |
        Осталось: {tasks.filter(task => !task.completed).length}
      </div>
    </div>
  )
}

export default App