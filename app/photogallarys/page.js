import PageHead from "../../components/PageHead";
import PhotoGallery from "../../components/PhotoGallery";
import { HOTEL, ROOMS } from "../../data/site";
import { photosIn } from "../../lib/photos";

export const metadata = { title: "Photo Gallery" };

export default function PhotoGallarys() {
  const sections = [
    {
      name: "Hotel & Property",
      folder: "Hotel-images",
      about: "Exterior views, reception, lobby, and on-site parking at Aadhith Residency.",
      youtube: HOTEL.youtube || "",
      photos: photosIn("Hotel-images"),
    },
    ...ROOMS.map((room) => ({
      ...room,
      photos: photosIn(room.folder),
    })),
  ];

  return (
    <>
      <PageHead title="Photo Gallery" />
      <div className="wrap inner">
        <p>Browse room and property photos and video tours by category. Click any photo to enlarge.</p>
        <PhotoGallery rooms={sections} />
      </div>
    </>
  );
}
