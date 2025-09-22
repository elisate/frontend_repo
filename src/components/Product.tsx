import axios from "axios";
import { useEffect, useState } from "react";
interface ProductData {
    prodName: string;
    prodDesc: string;
    prodPrice: number;
    prodQty: number;
}
export default function Product() {
    const [product, setProduct] = useState<ProductData[]>([]);
    useEffect(() => {
        try {
            const fetchData = async () => {
                const res = await axios.get(`http://localhost:5000/api_v1/product/get-all-products`)
                setProduct(res.data.products)
            }
            fetchData()
        }
        catch (error) {
            console.log("error while calling get products api", error);
        }
    }, [])
    return (
        <div>
            {product.map((item) => (
                <>
                    <div>{item.prodDesc}</div>
                    <div>{item.prodName}</div>
                    <div>{item.prodPrice}</div>
                    <div>{item.prodQty}</div>
                </>
            ))}
        </div>
    )
}