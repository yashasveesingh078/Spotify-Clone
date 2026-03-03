function AlbumCard({ title, description, image }) {
  return (
    <div className="w-[180px] bg-[#181818] p-4 rounded-lg hover:bg-[#282828] transition cursor-pointer group">

      <div className="relative">
        <img
          src={image}
          alt={title}
          className="w-full h-[160px] object-cover rounded-md mb-4"
        />

        {/* Play button hover */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
            ▶
          </div>
        </div>
      </div>

      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-400 mt-1">{description}</p>

    </div>
  );
}

export default AlbumCard;