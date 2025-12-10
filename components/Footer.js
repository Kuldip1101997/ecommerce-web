import React, { useContext, useState } from "react";
import { useRouter } from "next/router";
import moment from 'moment';
import { MdOutlineEmail } from "react-icons/md";
import { LuClock9 } from "react-icons/lu";
import { openCartContext } from "@/pages/_app";
import { CiLocationOn } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { useTranslation } from "react-i18next";

function Footer(props) {
  const router = useRouter();
  const [openCart, setOpenCart] = useContext(openCartContext);
  const { t } = useTranslation();

  return (
    <div>
      <div className="bg-white relative">
        <div className="max-w-7xl md:px-5 mx-auto h-full border-b border-b-[#00000050]"></div>
        {/* md:pb-10 pb-5 */}
        <div className="max-w-7xl md:px-5 mx-auto h-full  md:py-10 py-5">
          <div className="grid md:grid-cols-5 grid-cols-1">
            <div className="text-white px-5 md:px-0 flex flex-col md:justify-start justify-center md:items-start items-start  md:col-span-2">
              <div className="py-5">
                <img
                  className="md:w-[53px] w-[53px] h-[53px] object-contain rounded-[5px] -mt-6 cursor-pointer"
                  src="/logo.png"
                  alt=""
                  onClick={() => { router.push("/") }}
                />
              </div>

              <div className="flex justify-start items-center">
                <CiLocationOn className="w-[28px] h-[28px] text-3xl text-custom-purple mr-2" />
                <p className="text-custom-darkGray font-semibold text-base"> {t("Address")}: <span className="font-medium">Calle 12 No. 88, Frente a la Distribuidora Melvin, Santo Domingo, Barrio Nuevo, Villa Mella, R.D</span></p>
              </div>

              <div className="flex justify-start items-center pt-5">
                <FiPhone className="w-[18px] h-[18px] text-custom-purple mr-2" />
                <p className="text-custom-darkGray font-semibold text-base">
                  {t("Call Us:")} <a href="tel:(809)-564-0578" className="font-medium">(809)-564-0578</a></p>
              </div>

              <div className="flex justify-start items-center pt-5">
                <MdOutlineEmail className="w-[18px] h-[18px] text-custom-purple mr-2" />
                <p className="text-custom-darkGray font-semibold text-base">
                  {t("Email")} : {""} 
                  <a href="mailto:groceyish@contact.com" className="font-medium">groceyish@contact.com</a></p>
              </div>

              <div className="flex justify-start items-center pt-5">
                <LuClock9 className="w-[18px] h-[18px] text-custom-purple mr-2" />
                <p className="text-custom-darkGray font-semibold text-base">
                  {t("Work hours:")} <span className="font-medium">8:00 - 20:00, Sunday -  Thursday</span></p>
              </div>
            </div>

            <div className="px-5 md:px-0 flex flex-col md:justify-start justify-center md:items-center items-start md:pt-0 pt-5">
              <div className="flex flex-col md:items-start items-start">
                <p className="text-custom-darkGray text-2xl font-semibold pb-5 uppercase">{t("Account")}</p>
                <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { router.push('/favourite') }}>{t("Wishlist")}</p>
                <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { setOpenCart(true) }}>
                  {t("Cart")}</p>
                <p className="text-custom-darkGray text-base font-medium cursor-pointer" onClick={() => { router.push('/orders') }}>
                {t("Order List")}
                  </p>
              </div>
            </div>

            <div className="px-5 md:px-0 flex flex-col md:justify-start justify-center md:items-center items-start md:pt-0 pt-5">
              <div className="flex flex-col md:items-start items-start">
                <p className="text-custom-darkGray text-2xl font-semibold pb-5 uppercase">
                {t("Useful links")} </p>
                <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { router.push('/about-us') }}>
                {t("About us")}</p>
                <p className="text-custom-darkGray text-base font-medium cursor-pointer" onClick={() => { router.push('/contact-us') }}>
                {t("Contact us")}</p>
              </div>
            </div>

            <div className="px-5 md:px-0 flex flex-col md:justify-start justify-center md:items-center items-start md:pt-0 pt-5">
              <div className="flex flex-col md:items-start items-start">
              <p className="text-custom-darkGray text-2xl font-semibold pb-5 uppercase">
                {t("Help Center")}</p>
              <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { router.push('/faq') }}>
              {t("Q&A")}</p>
              <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { router.push('/privacy-policy') }}>{t("Privacy Policy")}</p>
              <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { router.push('/terms-condition') }}>{t("Term & Conditions")}</p>
              <p className="text-custom-darkGray text-base font-medium cursor-pointer pb-5" onClick={() => { router.push('/deliverypolicy') }}>{t("Delivery Policy")}</p>
              <p className="text-custom-darkGray text-base font-medium cursor-pointer" onClick={() => { router.push('/security-policiy') }}>{t("Security Policy")}</p>

              <div className=" flex flex-row mt-6">
                <img src="/Visa.png" className="mr-4 w-20 h-8" />
                <img src="/mastercard.png" className="w-20 h-10" />
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl md:px-5 mx-auto h-full border-t border-t-[#00000050] md:pb-10 pb-5"></div>
      <div className="max-w-7xl md:px-5 mx-auto w-full md:pb-10 pb-5 px-5">
        <div className="md:flex justify-between items-center">
          <p className="text-custom-darkGray text-base font-medium">© {moment().format('YYYY')}, {t("All rights reserved")}</p>
          <div className="flex gap-5 md:pt-0 pt-5">
          <a href="https://www.facebook.com/share/1AADeo94RY/?mibextid=wwXIfr">
            <img className="w-[44px] h-[44px] cursor-pointer" src="/facebookImg.png" /></a>
      
            <a href="https://www.instagram.com/aneudycell.srl?igsh=bmFtc2ducXlma3hy&utm_source=qr">
            <img className="w-[44px] h-[44px] cursor-pointer" src="/instagramImg.png" /></a>
        
          </div>
        </div>
      </div>

      <div className="max-w-7xl md:px-5 mx-auto h-full md:pb-0 pb-14"></div>

    </div>
    </div >
  );
}

export default Footer;
