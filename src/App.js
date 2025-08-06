import logo from "./logo.svg";
import "./App.css";
import Catagory from "./catagory";
import axios from 'axios'
import { useEffect, useState } from "react";



function App() {
let [finalcategory,setfinalcategory]=useState([])
let[finalProduct,setfinalProduct]=useState([])

  let getproducts=()=>{
    axios.get('https://dummyjson.com/products')
    .then((prodres)=>prodres.data)
    .then((finalRes)=>{
      setfinalProduct(finalRes.products)
    })
  }

  let getcategories=()=>{
    axios.get("https://dummyjson.com/products/categories")
    .then((res)=>res.data)
    .then((finaResponse)=>{
      setfinalcategory(finaResponse)
    })
  }

  useEffect(()=>{
    getcategories()
    getproducts()
  },[])

  let pItems = finalProduct.map((p,index)=>{
    return(
       <ProductItems key={index} pdata={p}/>
    )
  })
  return (
    <>
      <div className="py-[40px]">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-center text-[40px] font-bold mb-[30px]">
            Our Products
          </h1>

          <div className="grid grid-cols-[30%_auto] gap-5 items-start ">
           
            <Catagory  finalcategory={finalcategory}/>
        <div  className="grid grid-cols-4 gap-6">
       {pItems}
       
        </div>
           
           
           
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

function ProductItems({pdata}) {
  console.log(pdata)
  return (
    
    
      <div className="shadow-lg rounded-lg overflow-hidden bg-white">
        <img
          className="w-full h-[200px] object-cover"
          src={pdata.images}
          alt="Product"
        />
        <div className="p-4 text-center">
          <h4 className="text-[18px] font-semibold mb-2">{pdata.title}</h4>
          <p className="text-[16px] text-gray-700">{pdata.price}</p>
          <p className="text-[16px] text-gray-700">{pdata.description}</p>
     
        </div>
      </div>
   
  );
}
