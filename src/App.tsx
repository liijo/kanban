import { Board } from './components/Board'

function App() {
  return (
    <div className="min-h-screen w-full bg-neutral-950 text-white flex flex-col">
      <header className="p-4 border-b border-neutral-800 bg-neutral-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-neutral-100 flex items-center gap-2">
            Kanban Board
            <span className="text-xs font-normal text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">Alpha</span>
          </h1>
        </div>
      </header>
      <main className="flex-1 overflow-hidden pt-8">
        <Board />
      </main>
    </div>
  )
}

export default App
