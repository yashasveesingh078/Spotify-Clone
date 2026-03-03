import Topbar from "./Topbar";
import AlbumCard from "./AlbumCard";
import PlaylistRow from "./PlayListRow";

function MainContent() {

  const playlists = [
    {
      id: 1,
      title: "Liked Songs",
      description: "Your favourite tracks",
      image: "https://picsum.photos/200?1",
    },
    {
      id: 2,
      title: "Daily Mix 1",
      description: "Made for you",
      image: "https://picsum.photos/200?2",
    },
    {
      id: 3,
      title: "Workout Mix",
      description: "Energy booster",
      image: "https://picsum.photos/200?3",
    },
    {
      id: 4,
      title: "Chill Vibes",
      description: "Relax & focus",
      image: "https://picsum.photos/200?4",
    },
    {
      id: 5,
      title: "Top Hits 2024",
      description: "Trending now",
      image: "https://picsum.photos/200?5",
    },
    {
      id: 6,
      title: "Party Mode",
      description: "Let’s go!",
      image: "https://picsum.photos/200?6",
    },
  ];

  const albums = [
    {
      id: 1,
      title: "Discover Weekly",
      description: "Your weekly mixtape",
      image: "https://picsum.photos/300?7",
    },
    {
      id: 2,
      title: "Daily Mix 2",
      description: "Fresh hits",
      image: "https://picsum.photos/300?8",
    },
    {
      id: 3,
      title: "Focus Flow",
      description: "Deep concentration",
      image: "https://picsum.photos/300?9",
    },
    {
      id: 4,
      title: "Evening Chill",
      description: "Calm vibes",
      image: "https://picsum.photos/300?10",
    },
    {
      id: 5,
      title: "Trending Now",
      description: "Hot right now",
      image: "https://picsum.photos/300?11",
    },
  ];

  return (
    <div className="flex-1 bg-gradient-to-b from-[#7a1f1f] to-black p-6 overflow-y-auto">

      <Topbar />

      <h2 className="text-2xl font-bold mb-6">Good Evening</h2>

      <div className="grid grid-cols-3 gap-4 mb-10">
        {playlists.map((item) => (
          <PlaylistRow key={item.id} {...item} />
        ))}
      </div>

      <h1 className="text-3xl font-bold mb-6">Made For You</h1>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {albums.map((album) => (
          <AlbumCard key={album.id} {...album} />
        ))}
      </div>

    </div>
  );
}

export default MainContent;