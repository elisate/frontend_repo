import { useEffect, useState } from "react"
import axios from "axios"

interface ProductData {
    _id: string;
    prodName: string;
    prodDesc: string;
    prodPrice: number;
    prodQty: number;
}
export default function ProductsTable() {
    const [products, setProducts] = useState<ProductData[]>([])
    useEffect(() => {
        try {
            const fetchProducts = async () => {
                const response = await axios.get(`http://localhost:5000/api_v1/product/get-all-products`)
                setProducts(response.data.products)
            }
            fetchProducts();
        }
        catch (error) {
            console.log("error while calling get products api", error);

        }




                                   }, [])
    return (
        <table>
            <thead>
                <tr>
                    <th className="pl-[0.5rem]">Id</th>
                    <th className="pl-[0.5rem]">Product Name</th>
                    <th className="pl-[0.5rem]">Product Description</th>
                    <th className="pl-[0.5rem]">Product Price</th>
                    <th className="pl-[0.5rem]">Product Quantity</th>
                    <th className="pl-[0.5rem]">Actions</th>
                </tr>
            </thead>
            <tbody>
                {products.map((item) => (
                    <tr>
                        <td className="pl-[0.5rem]">{item._id}</td>
                        <td className="pl-[0.5rem]">{item.prodName}</td>
                        <td className="pl-[0.5rem]">{item.prodDesc}</td>
                        <td className="pl-[0.5rem]">{item.prodPrice}</td>
                        <td className="pl-[0.5rem]">{item.prodQty}</td>
                        <td className="pl-[0.5rem] flex flex-row items-center gap-4 cursor-pointer"><span className="text-green-950">View</span><span className="text-green-300">Edit</span>
                        <span className="text-red-500">Delete</span></td>
                    </tr>

                )
                )}
            </tbody>

        </table>
    )
}