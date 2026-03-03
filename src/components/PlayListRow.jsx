function PlaylistRow({ title, description, image }) {
  return (
    <div className="flex items-center bg-[#181818] hover:bg-[#282828] transition rounded-md overflow-hidden cursor-pointer group relative">

      {/* Left Image */}
      <img
        src={image}
        alt={title}
        className="w-[80px] h-[80px] object-cover"
      />

      {/* Text */}
      <div className="ml-4 flex-1">
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-400">{description}</p>
      </div>

      {/* Play Button */}
      <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition">
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
          ▶
        </div>
      </div>
    </div>
  );
}

export default PlaylistRow;