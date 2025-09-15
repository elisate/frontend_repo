
import pic1 from "../assets/pict1.jpg";
import pic2 from "../assets/pic2.jpg";
import pic3 from "../assets/pic3.jpg";
interface Card {
    id: number,
    cardtitle: string,
    cardContet: string,
    cardImage: string,
}

function ServicePage() {
    const serviceCard: Card[] = [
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
    return (
        <div className="flex flex-row justify-between p-5">
            {serviceCard.map((item, index) => (
                <div key={index} className="flex flex-col gap-2">
                    <div>
                      <img src={item.cardImage} className="w-[15rem]"/>
                    </div>
                    <div>{item.cardtitle}</div>
                    <div>{item.cardContet}</div>
                    <div><span>Read More</span></div>
                </div>
            ))}
        </div>
    )
}
export default ServicePage;

