import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loader from './Loader';
import { Link } from 'react-router-dom';
const ProductDetails = () => {
    const [detailsData, setDetailsData] = useState([])
    const [loading, setLoading] = useState(false);
    const {id} = useParams();
    const fetchDatafromApi =async ()=>{
        setLoading(true)
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`)
        
        setDetailsData(response.data)
        console.log(response.data)
        setLoading(false)
    }

    useEffect(()=>{
        fetchDatafromApi();
    },[id])

    if(loading) return <Loader/>
  return (
    <>
     
        <div>
            { detailsData &&(
                <div className='max-w-7xl m-auto mt-24 p-6 rounded-3xl border-2 bg-gray-800 flex justify-between items-center gap-3 flex-col md:flex-row px-16'>
                    <div>
                   
                        <img src={detailsData.image} alt="" />
                   
                    </div>
                    <div className='text-center'>
                        <h1 className='text-2xl text-yellow-500 font-medium font-serif'>{detailsData.title}</h1>
                        <p className='text-lg font-medium'>{detailsData.description}</p>
                        <h4 className='text-2xl text-gray-300 font-sans'> Rs {detailsData.price}</h4>

                       <Link to={'/products'} ><button className='text-2xl font-semibold cursor-pointer'>Home</button></Link>
                    </div>
                </div>
            )
               
            }
        </div>
    
    </>
  )
}

export default ProductDetails
