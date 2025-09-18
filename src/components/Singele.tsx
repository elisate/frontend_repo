import { useParams } from "react-router-dom";
import { serviceCard } from "./Service";

export default function SinglePage() {
  const { id } = useParams();
 const item = serviceCard.find((display) => display.id === Number(id));

  return (
    <div className="flex flex-col items-center p-5">
      <img src={item?.cardImage} className="w-[20rem]" alt={item?.cardtitle} />
      <h2 className="text-xl font-bold mt-4">{item?.cardtitle}</h2>
      <p className="mt-2">{item?.cardContet}</p>
    </div>
  );
}
