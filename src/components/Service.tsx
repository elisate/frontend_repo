
import pic1 from "../assets/pict1.jpg";
import pic2 from "../assets/pic2.jpg";
import pic3 from "../assets/pic3.jpg";
import { useNavigate } from "react-router-dom";
export interface Card {
    id: number,
    cardtitle: string,
    cardContet: string,
    cardImage: string,
}
 export const serviceCard: Card[] = [
        {
            id: 1,
            cardtitle: "Software Development",
            cardContet: "software content",
            cardImage: pic1
        },
        {
            id: 2,
            cardtitle: "Embedded Systems",
            cardContet: "Embedded Sytem content",
            cardImage: pic2
        },
        {
            id: 3,
            cardtitle: "Data Anlytics",
            cardContet: "Data Analytics content",
            cardImage: pic3
        }

    ]

function ServicePage() {
    const navigate = useNavigate();

    const handleSinglePage = (id:number) => {
        navigate(`/singleCard/${id}`);
        
     }

   
    return (
        <div className="flex flex-row justify-between p-5">
            {serviceCard.map((item, index) => (
                <div key={index} className="flex flex-col gap-2">
                    <div>
                      <img src={item.cardImage} className="w-[15rem]"/>
                    </div>
                    <div>{item.cardtitle}</div>
                    <div>{item.cardContet}</div>
                    <div className="cursor-pointer"><span onClick={()=>{handleSinglePage(item.id)}}>Read More</span></div>
                </div>
            ))}
        </div>
    )
}
export default ServicePage;

