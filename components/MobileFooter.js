import React, { useContext } from 'react'
import { FiShoppingCart } from "react-icons/fi";
import { RiHistoryFill } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { IoHomeOutline } from "react-icons/io5";
import { useRouter } from "next/router";
import { TbCategory } from "react-icons/tb";
import { openCartContext,cartContext } from '@/pages/_app';
import { useTranslation } from 'react-i18next';

function MobileFooter() {
    const router = useRouter();
    const { t } = useTranslation()
    const [openCart, setOpenCart] = useContext(openCartContext);
    const [cartData, setCartData] = useContext(cartContext);
    return (
        <div className='bg-white w-full h-14 grid grid-cols-4'>
            <div className='flex flex-col justify-center items-center'>
                <IoHomeOutline className='w-[20px] h-[20px] text-black' onClick={() => { router.push('/') }} />
                <p className='text-black font-normal text-xs'>{t("Home")}</p>
            </div>
            <div className='flex flex-col justify-center items-center'>
                <TbCategory className='w-[20px] h-[20px] text-black' onClick={() => { router.push('/categories/all') }} />
                <p className='text-black font-normal text-xs'>{t("Categories")}</p>
            </div>
            <div className='relative flex flex-col justify-center items-center'>
                <FiShoppingCart className=' w-[20px] h-[20px] text-black' onClick={() => { setOpenCart(true); }} />
                <p className='text-black font-normal text-xs'>{t("Cart")}</p>
                {cartData.length > 0 && (
                <div className="absolute bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center -top-1 right-6 md:w-5 md:h-5  text-[10px]">
                    {cartData.length}
                </div>
            )}
            </div>
            

            <div className='flex flex-col justify-center items-center'>
                <CgProfile className='w-[20px] h-[20px] text-black' onClick={() => { router.push('/account') }} />
                <p className='text-black font-normal text-xs'>{t("Account")}</p>
            </div>
        </div>
    )
}

export default MobileFooter
