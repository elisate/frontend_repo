import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
const HomePage = () => {
const [_product,setProduct]= useState([]);

useEffect(()=>{ 
    const fetchProduct = async()=>{
        try {
            const res = await axios.get("http://localhost:5000/api_v1/product/getAllProduct");          
            setProduct(res.data);
            console.log("product",res.data);
        } catch (error) {
            console.log(error);
        }   
    }
    fetchProduct();
},[])
  
    return (
        <div className="p-10">
            <div className="flex flex-row gap-4">

               
            </div>

            
        </div>

    )
}
export default HomePage;