import RoomCard from "./RoomCard";
import { ROOMS } from "../data/site";
import { photosIn } from "../lib/photos";

export default function RoomList() {
  return (
    <div className="grid">
      {ROOMS.map((room) => <RoomCard key={room.name} room={room} photos={photosIn(room.folder)} />)}
    </div>
  );
}
