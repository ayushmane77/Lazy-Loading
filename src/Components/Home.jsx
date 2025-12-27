import React, { useState } from 'react'
import { useEffect } from 'react'
import ProductsList from './ProductsList';


const Home = () => {
    const [skip, setSkip] = useState(0);
    const [apiData, setApiData] = useState([]);
    const [hasMore, setHasMore] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const getData = async () => {

        if (isLoading) return; // ⛔ prevent overlap

        setIsLoading(true);

        try {
            const requestedData = await fetch(`https://dummyjson.com/products?limit=10&skip=${skip}`);
            const requiredData = await requestedData.json();

            // console.log(requiredData);

            const data = await requiredData.products;
            console.log(data);
            if (data.length === 0) {
                setHasMore(false);
                return;
            }

            setApiData((prev)=>{
                return [...prev,...data];
            });
        }
        catch (err) {
            console.log(err);
        }
        finally {
            setIsLoading(false); // 🔓 unlock
        }
    }

   const handlePagination = async () =>{

    if (!hasMore || isLoading) return;
    if(window.innerHeight + document.documentElement.scrollTop + 1 >= document.documentElement.scrollHeight){
        setSkip((prev)=>prev + 10);
    }
   }

    useEffect(() => {
        getData();
    }, [skip]);

    useEffect(() => {
        window.addEventListener("scroll", handlePagination);
        return ()=>{
            window.removeEventListener("scroll",handlePagination);
        }

    }, [])


    return (
        <>
            <ProductsList productsData={apiData} />
        </>
    )
}

export default Home