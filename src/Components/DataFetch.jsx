import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DataFetch = () => {
    let api = "https://dummyjson.com/products";
    const [data, setData] = useState([]);

    const fetchData = async () => {
        try {
            const res = await axios.get(api);
            
            setData(res.data.products); 
            console.log("DataFetched: ", res.data.products);

        } catch (error) {
            console.log("Error occurred during fetchData", error);
        }
    };

    useEffect(() => {
        
        fetchData(); 
    }, []);

   
    return (
        <div>
            {data.length === 0 ? (
                <p className='bg-red-600 text-3xl text-white m-20 p-5'>Not added data yet </p>
            ) : (<div className='grid grid-cols-3 p-2 gap-1'>
                {data.map((item, index)=>(
                    <div className='border m-2 p-2'>
                        <img src={item.images} alt='image' />
                        <h2>{item.title}</h2>
                        <p className='h-35 p-1 border rounded-md  bg-green-300  text-white'>{item.description}</p>


                        <div className='flex justify-between p-2 m-2'>
                        <p className='text-amber-300 p-2 bg-purple-400 rounded-md '>Price: ${item.price}</p>
                        <p className='bg-purple-400 p-2 rounded-md text-white'>Category: {item.category}</p>
                        </div>

                    </div>
                ))
                }
                
                
               
                </div>
            )}
        </div>
    );
};

export default DataFetch;
