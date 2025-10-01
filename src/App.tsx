import KanbanBoard from './components/KanbanBoard';

function App() {
  return (
    <div className="min-h-screen font-sans">
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-700">縁 (enn)</h1>
        {/* AIストーリー生成ボタンを後から追加するためのプレースホルダー */}
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors duration-200">
          AI Story Generation (WIP)
        </button>
      </header>
      <main className="p-4">
        <KanbanBoard />
      </main>
    </div>
  );
}

export default App;
