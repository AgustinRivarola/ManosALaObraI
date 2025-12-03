import './App.css' 

function App() {
  return (
    <div className="container">
      
      {/* Encabezado según el wireframe */}
      <h1 className="title">LISTA DE TAREAS DE AGUS</h1>

      {/* Input y Botón de agregar */}
      <div className="input-container">
        <input type="text" placeholder="Nombre de la tarea" className="task-input" />
        <button className="add-btn">ADD</button>
      </div>

      {/* Lista de tareas */}
      <ul className="task-list">
        
        {/* Tarea N */}
        <li className="task-item">
          <div className="task-content">
            <input type="checkbox" />
            <span>Task N</span>
          </div>
          <button className="delete-btn">🗑️</button>
        </li>

        {/* Tarea N-1 */}
        <li className="task-item">
          <div className="task-content">
            <input type="checkbox" />
            <span>Task N-1</span>
          </div>
          <button className="delete-btn">🗑️</button>
        </li>

        {/* Tarea Completada (Simulada) */}
        <li className="task-item">
          <div className="task-content">
            {/* readOnly evita warnings de React al no tener lógica aún */}
            <input type="checkbox" checked readOnly /> 
            <span style={{ textDecoration: 'line-through' }}>Completed Task N-2</span>
          </div>
          <button className="delete-btn">🗑️</button>
        </li>

        {/* Tarea K */}
        <li className="task-item">
          <div className="task-content">
            <input type="checkbox" />
            <span>Task K</span>
          </div>
          <button className="delete-btn">🗑️</button>
        </li>

         {/* Tarea Completada 1 */}
         <li className="task-item">
          <div className="task-content">
            <input type="checkbox" checked readOnly />
            <span style={{ textDecoration: 'line-through' }}>Completed Task 1</span>
          </div>
          <button className="delete-btn">🗑️</button>
        </li>

      </ul>
    </div>
  )
}

export default App