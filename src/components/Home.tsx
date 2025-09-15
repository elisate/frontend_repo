import { useState } from "react";
const HomePage = () => {
    const [initial, setInitial] = useState<number>(0);
    const handleAddition = () => {
        setInitial(initial + 1);
    }
    const handleSubstraction = () => {
        setInitial(initial - 1)
    }
    return (
        <div className="p-10">
            <div className="flex flex-row gap-4">

                <button className="p-1 w-16 bg-blue-500 rounded-sm text-white" onClick={handleAddition}>add</button>
                <button className="p-1 w-16 bg-red-400 rounded-sm text-white" onClick={handleSubstraction}>Sub</button>
            </div>

            <div><span className="text-2xl font-bold">Output:</span><span className="text-blue-500 pl-2 font-semibold">{initial}</span></div>
        </div>

    )
}
export default HomePage;