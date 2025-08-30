import './App.css'
import AddTask from './components/AddTask'
import Tasklist from './components/Tasklist'
import Filtertask from './components/Filtertask'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-pink-100 to-yellow-100 flex flex-col items-center p-6">
      {/* Main Card */}
      <div className="w-full max-w-xl bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-white/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition duration-500">
        
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-8 drop-shadow-sm">
          Task Manager 
        </h1>

        {/* Add Task */}
        <div className="mb-6 animate-fadeIn">
          <AddTask />
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-6 animate-slideUp">
          <Filtertask />
        </div>

        {/* Task List */}
        <Tasklist />
      </div>

      {/* Footer */}
      <p className="mt-8 text-sm text-gray-700 font-medium opacity-80 hover:opacity-100 transition">
        Built with <span className="text-red-500">❤️</span> using 
        <span className="font-semibold text-indigo-500"> React</span> + 
        <span className="font-semibold text-purple-500"> Redux</span> + 
        <span className="font-semibold text-pink-500"> TailwindCSS</span>
      </p>
    </div>
  )
}

export default App
