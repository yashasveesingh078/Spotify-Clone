function Topbar() {
  return (
    <div className="flex items-center justify-between mb-6">
      
      <div className="flex items-center gap-4">
        <button className="w-8 h-8 bg-black/50 rounded-full flex items-center justify-center">
          ←
        </button>
        <button className="w-8 h-8 bg-black/50 rounded-full flex items-center justify-center">
          →
        </button>
      </div>

      <div className="flex-1 max-w-[500px] mx-8">
        <input
          type="text"
          placeholder="What do you want to play?"
          className="w-full bg-[#242424] text-white px-4 py-2 rounded-full outline-none"
        />
      </div>

      <button className="bg-white text-black px-4 py-2 rounded-full font-semibold">
        Explore Premium
      </button>

    </div>
  );
}

export default Topbar;