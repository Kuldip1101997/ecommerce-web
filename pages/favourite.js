import { Api } from '@/services/service';
import React, { useState, useEffect } from 'react'
import { useRouter } from "next/router";
import GroceryCategories from '@/components/GroceryCatories';
import { useTranslation } from 'react-i18next';
import Skeleton from "@mui/material/Skeleton";

function Favourite(props) {
    const router = useRouter();
    const {t} = useTranslation()
    const [favouriteList, setFavouriteList] = useState([]);
    const [favouriteLoading, setFavouriteLoading] = useState(false);
      const [count, setCount] = useState(0);
      const [columns, setColumns] = useState(4);

      useEffect(() => {
        const updateColumns = () => {
          const containerWidth = Math.min(window.innerWidth, 1400); // Max width limit
          const cols = Math.max(2, Math.floor(containerWidth / 220)); // Dynamically calculate columns
          setColumns(cols);
        };
    
        const handleResize = () => {
          clearTimeout(window.resizeTimer);
          window.resizeTimer = setTimeout(updateColumns, 200);
        };
    
        updateColumns();
        window.addEventListener("resize", handleResize);
    
        return () => window.removeEventListener("resize", handleResize);
      }, []);

    useEffect(() => {
        getFavourite()
    }, [])

    const getFavourite = async () => {
        props.loader(true);
        setFavouriteLoading(true);
        Api("get", "getFavourite", "", router).then(
            (res) => {
                props.loader(false);
                setFavouriteLoading(false);
                console.log("res================>", res);
                setFavouriteList(res.data);
            },
            (err) => {
                props.loader(false);
                setFavouriteLoading(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    if (favouriteLoading) {
        return (
            <div className="bg-white w-full">
                <section className="bg-white w-full  relative flex flex-col justify-center items-center">
                    <div className="max-w-7xl md:px-5 mx-auto w-full px-5 md:pt-10 pt-5 md:pb-10 pb-5">
                        <p className='text-2xl text-black font-bold pb-5'>
                        {t("My Favourite Product")}</p>
                        <div className="grid md:grid-cols-5 grid-cols-1 w-full gap-5">
                            {[1, 2, 3, 4, 5].map((item, i) => (
                                <div key={i} className='w-full'>
                                    <Skeleton variant="rectangular" width={220} height={220} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        )
    }


    return (
        <div className="bg-white w-full">
            <section className="bg-white w-full  relative flex flex-col justify-center items-center">
                <div className="max-w-7xl md:px-5 mx-auto w-full px-5 md:pt-10 pt-5 md:pb-10 pb-5 2xl:h-screen">
                    <p className='text-2xl text-black font-bold pb-5'>
                    {t("My Favourite Product")}</p>
                    <div className="grid md:grid-cols-5 grid-cols-1 w-full gap-5">
                        {favouriteList.map((item, i) => (
                            <div key={i} className='w-full'>
                                <GroceryCategories item={item?.product} i={i} url={`/product-details/${item?.product?.slug}`} toaster={props.toaster} />
                            </div>
                        ))}
                    </div>
                    {favouriteList?.length === 0 && <div className="flex justify-center items-center md:h-[450px]">
                        <p className="text-2xl text-black font-normal text-center">{t("No favourites product available")}</p>
                    </div>}
                </div>
            </section>
        </div>
    )
}

export default Favourite
