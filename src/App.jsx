import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import RightPanel from "./components/RightPanel";
import Player from "./components/Player";

function App() {
  return (
    <div className="h-screen flex flex-col bg-black text-white">
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MainContent />
        <RightPanel />
      </div>

      <Player />
      
    </div>
  );
}

export default App;