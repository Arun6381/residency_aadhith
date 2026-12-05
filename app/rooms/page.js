import PageHead from "../../components/PageHead";
import RoomList from "../../components/RoomList";

export const metadata = { title: "Rooms" };

export default function Rooms() {
  return (
    <>
      <PageHead title="Rooms" />
      <div className="wrap inner">
        <p>Choose a room, then check live dates and prices on our booking partner&apos;s site.</p>
        <RoomList />
      </div>
    </>
  );
}
