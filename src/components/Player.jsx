function Player() {
  return (
    <div className="h-[80px] bg-[#181818] border-t border-gray-800 flex items-center justify-between px-6">
      
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-700 rounded-md"></div>
        <div>
          <p className="text-sm">Song Name</p>
          <p className="text-xs text-gray-400">Artist</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button>⏮</button>
        <button className="bg-white text-black w-10 h-10 rounded-full">
          ▶
        </button>
        <button>⏭</button>
      </div>

      <div className="w-[200px] h-1 bg-gray-700 rounded-full"></div>

    </div>
  );
}

export default Player;