
import { useNavigate } from "react-router-dom"
import project1 from "../assets/projectimages/project1.jpg"
import project2 from "../assets/projectimages/project2.jpg"
import project3 from "../assets/projectimages/project3.jpg"
import project4 from "../assets/projectimages/project4.jpg"
interface ProjectData {
    image: string,
    id: number,
    title: string,
    desc: string,
    budget: string,
    benef: string
}
export const ProjectArray: ProjectData[] = [
    {

        id: 1,
        image: project1,
        title: "Manfact Project",
        desc: "industry development",
        budget: "2M",
        benef: "Citizens"
    }
    ,
    {

        id: 2,
        image: project2,
        title: "Transport Project",
        desc: "Transportatuon",
        budget: "5m",
        benef: "Business Man"
    },
    {

        id: 3,
        image: project3,
        title: "Ecommerce  Project",
        desc: "Business development",
        budget: "10M",
        benef: "Customers"
    },
    {

        id: 4,
        image: project4,
        title: "agribusiness Project",
        desc: "Agriculture development",
        budget: "2M",
        benef: "Farmers"
    }
]


export default function Project() {
    const navigate = useNavigate();

    const handleViewSingleRow = (id: number) => {
        navigate(`/singleView/${id}`)

    }


    return (
        < div className="pl-[10rem] pb-7 pt-7">
            <table className="border-separate border border-black border-spacing-[2rem]">
                <thead>
                    <tr className="pb-[2rem]">
                        <th>No</th>
                        <th>Image</th>
                        <th className="pb-[1rem]">
                            Title
                        </th>
                        <th className="pb-[1rem]">
                            Descrption
                        </th>
                        <th className="pb-[1rem]">
                            Budgest
                        </th>
                        <th className="pb-[1rem]">
                            Beneficialies
                        </th>
                        <th className="pb-[1rem]">
                            Actions
                        </th>
                    </tr>
                </thead>

                {ProjectArray.map((item, id) => (
                    <tbody>
                        <tr key={id}>
                            <td>{id + 1}</td>
                            <td><img src={item.image} className="w-[10rem] h-[5rem]"/></td>
                            <td className="pb-[1rem]">{item.title}</td>
                            <td className="pb-[1rem]">{item.desc}</td>
                            <td className="pb-[1rem]">{item.budget}</td>
                            <td className="pb-[1rem]">{item.benef}</td>
                            <td className="pb-[1rem] cursor-pointer"
                                onClick={() => { handleViewSingleRow(item.id) }}
                            >view</td>
                        </tr>
                    </tbody>

                ))}
            </table>
        </div>

    )
}