import { PiCirclesFourLight } from "react-icons/pi";
import { FaPhoneAlt } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { TiArrowSortedUp } from "react-icons/ti";
import { IoIosArrowBack } from "react-icons/io";
import { Api } from "@/services/service";
import { FaQuestion } from "react-icons/fa6";
import { BiCategory } from "react-icons/bi";
import { languageContext } from "@/pages/_app";
import { useContext } from "react";
import { useTranslation } from "react-i18next";

function HeaderFirst(props) {
  const router = useRouter();
  const [showHover, setShowHover] = useState(true);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedTab, setSelectedTab] = useState('home');

  const [lang, setLang] = useState(null);
  const [globallang, setgloballang] = useContext(languageContext);
  const { i18n } = useTranslation();
  const { t } = useTranslation();

  const currentRoute = router.pathname;
  const normalizedRoute = currentRoute.replace(/^\/(es|en)(?=\/)/, "");

  useEffect(() => {
    getCategory();
  }, []);

  const getCategory = async () => {
    props.loader(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setCategoryData(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        // props.toaster({ type: "error", message: err?.message });
      }
    );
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
    <div className="w-full md:border-b border-b-0 border-b-gray-400">
      <div className="max-w-7xl md:px-5 mx-auto w-full bg-white">
        <div className="hidden lg:flex justify-between my-2 ">
          <div className="relative group" onClick={() => { setShowHover(true) }} >
            <button className="h-[50px] rounded-[2px] bg-custom-purple font-semibold text-white text-base flex justify-center items-center px-5">
              <PiCirclesFourLight className="w-[35px] h-[35px] text-white" />
              <span className="ml-5">{t("Browse All Categories")}</span>
            </button>

            {showHover && (
              <div
                className={` lg:absolute top-[32px] right-0 lg:min-w-[265px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block md:z-40`}
              >
                <div className="bg-custom-purple  lg:shadow-inner z-10 rounded-md lg:mt-8 shadow-inner">
                  <TiArrowSortedUp
                    className={`group-hover:lg:block lg:hidden h-5 w-5 text-custom-purple  absolute top-5 right-0`}
                  />
                  <div className="w-full">
                    {categoryData.map((item, i) => (<div key={i} className={`px-5 cursor-pointer py-2 shadow-inner feature1  flex justify-between items-center cursor-pointer1 ${categoryData?.length !== i + 1 ? 'border-b-2 border-white' : ""}`} onClick={() => { router.push(`/categories/${item?.slug}`) }}>
                      <p className="text-white text-base cursor-pointer	font-normal">{item?.name}</p>
                      <IoIosArrowBack className="w-[22px] h-[22px] text-white rotate-180" />
                    </div>))}
                  </div>
                </div>
              </div>
            )}


          </div>

          <div className="flex justify-center items-center">
            <ul className="flex items-center gap-8 my-2">
              <div className="flex items-center">
                <FiHome className={`w-5 h-5 ${(selectedTab === "home" && normalizedRoute === "/" ) ? 'text-custom-red' : 'text-custom-darkGray'}`} />
                <p className={`text-base font-medium cursor-pointer ml-2 ${(selectedTab === "home" && normalizedRoute === "/" ) ? 'text-custom-red' : 'text-custom-darkGray'}`} onClick={() => { router.push('/'); setSelectedTab('home'); }}>
                  {t("Home")}
                </p>
              </div>
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full flex justify-center items-center ${(selectedTab === "about-us" && normalizedRoute === "/about-us")  ? 'bg-custom-red' : 'bg-custom-darkGray'}`}>
                  <FaQuestion className="text-white w-4 h-4" />
                </div>
                <p className={`text-base font-medium cursor-pointer ml-2 ${(selectedTab === "about-us" && normalizedRoute === "/about-us") ? 'text-custom-red' : 'text-custom-darkGray'}`} onClick={() => { router.push('/about-us'); setSelectedTab('about-us'); }}>
                  {t("About us")}
                </p>
              </div>
              <div className="flex items-center">
                <BiCategory className={`w-5 h-5 ${(selectedTab === "categories" && normalizedRoute.startsWith("/categories")) ? 'text-custom-red' : 'text-custom-darkGray'}`} />
                <p className={`text-base font-medium cursor-pointer ml-2 ${(selectedTab === "categories" && normalizedRoute.startsWith("/categories")) ? 'text-custom-red' : 'text-custom-darkGray'}`} onClick={() => { router.push('/categories/all'); setSelectedTab('categories'); }}>
                  {t("Categories")}
                </p>
              </div>
            </ul>
          </div>

          <div className="my-2 flex items-center gap-5 justify-center">
            <p className="my-1 text-custom-red">
              <FaPhoneAlt />
            </p>
            <a href="tel:(809)-564-0578" className="text-custom-red font-medium cursor-pointer">(809)-564-0578</a>

             <div className="flex rounded-lg">
              <select className="bg-white w-full  px-4 font-normal text-xs text-black outline-none" type="text" placeholder="English"
                value={lang}
                onChange={(e) => handleClick(e.target.value)}
              >
                <option value={"es"}>Spanish</option>
                <option value={"en"}>English</option>
                
              </select>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default HeaderFirst;
