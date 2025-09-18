import { useParams } from "react-router-dom"
import { ProjectArray } from "./Project"

export default function ViewSingleData() {
    const { id } = useParams();
    const projects = ProjectArray.find((data) => data.id === Number(id))
    return (
        <div className="p-[5rem]">
            <div className="flex flex-col gap-4 shadow-md w-fit p-4">
                <div><img src={projects?.image} className="w-[20rem]"/></div>
                <div>
                    <span className="font-bold">Title:</span><span className="font-normal pl-3">{projects?.title}</span>
                </div>
                <div>    <span className="font-bold">Description:</span><span className="font-normal pl-3">{projects?.desc}</span> </div>
                <div>    <span className="font-bold">Budget:</span><span className="font-normal pl-3">{projects?.budget}</span> </div>
                <div>    <span className="font-bold">Beneficialies:</span><span className="font-normal pl-3">{projects?.benef}</span> </div>
            </div>
        </div>

    )
}

