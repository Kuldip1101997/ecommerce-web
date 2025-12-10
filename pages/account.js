import React, { useContext, useState } from 'react'
import { useRouter } from "next/router";
import { userContext } from './_app';
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { PiSignOutFill } from 'react-icons/pi'
import { useTranslation } from 'react-i18next';
import { languageContext } from "@/pages/_app";
import MyProfile from "./MyProfile"
import Swal from "sweetalert2";

function Account(props) {
  const router = useRouter();
  const { t } = useTranslation();
  const [user, setUser] = useContext(userContext);
  const [lang, setLang] = useState(null);
  const [globallang, setgloballang] = useContext(languageContext);
  const { i18n } = useTranslation();

  const logOut = () => {
    Swal.fire({
      title: t("Are you sure?"), // Call t() directly
      text: t("Do you want to sign out?"), // Call t() directly
      showCancelButton: true,
      cancelButtonColor: "#d33",
      confirmButtonColor: "#1E90FF",
      confirmButtonText: t("Yes"), // Call t() directly
      cancelButtonText: t("No"),
      width: "350px", // Call t() directly
    }).then((result) => {
      if (result.isConfirmed) {
        setUser({});
        localStorage.removeItem('userDetail');
        localStorage.removeItem('token');
        router.push('/auth/signIn');
      }
    });
  };

  function handleClick(idx) {
    try {
      setLang(idx);
      const language = idx || "es";
      console.log(language);
      i18n.changeLanguage(language);
      setgloballang(language);
      localStorage.setItem("LANGUAGE", language);
    } catch (err) {
      console.log(err.message);
    }
  }
  return (
    <div className='w-full px-5 pt-5 pb-5 min-h-screen'>
      <div className='flex justify-center items-center gap-10'>
        {/* <p className='text-black font-bold text-[24px]'> 
                    {t("Edit Profile")} </p> */}
        <div className='flex gap-2'>
          {user?.username && <div className='bg-custom-purple h-[40px] w-[40px] rounded-full flex justify-center items-center'>
            <p className="font-bold text-white text-base text-center capitalize">
              {user?.username
                ?.charAt(0)
                .toUpperCase()}
            </p>
          </div>}
          {!user?.username && <button className='bg-custom-purple rounded-xl px-2 py-1.5 w-[150px] text-white text-base font-normal' onClick={() => { router.push('/auth/signIn') }}>
            {t("Sign in")}</button>}

          {user?.username && (
            <div className='w-[40px] h-[40px] bg-custom-purple rounded-full flex justify-center items-center' onClick={() => { logOut() }}>
              <PiSignOutFill className='text-white w-[23px] h-[23px]' />
            </div>
          )}


          <div className="flex rounded-lg">
            <select className="bg-white   border border-black py-1 rounded-xl px-2 w-[90px] font-normal text-sm text-black outline-none" type="text" placeholder="English"
              value={lang}
              onChange={(e) => handleClick(e.target.value)}
            >
              <option value={"es"}>Spanish</option>
              <option value={"en"}>English</option>

            </select>
          </div>
        </div>
      </div>
      {user?.username && (
        <div>
          <MyProfile {...props}
          />
        </div>
      )}

    </div>
  )
}

export default Account
