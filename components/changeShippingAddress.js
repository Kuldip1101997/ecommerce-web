import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { IoIosContact } from "react-icons/io";
import { AiOutlineMail, AiFillLock, AiOutlineUser } from "react-icons/ai";
import { Api } from "@/services/service";
import { checkForEmptyKeys } from "@/services/InputsNullChecker";
import { MdPassword } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { FaLocationArrow } from "react-icons/fa6";
import { PinDrop } from "@mui/icons-material";
import { BiGlobe, BiUserCircle } from "react-icons/bi";
import { FaPhoneAlt } from "react-icons/fa";
import { PiCity } from "react-icons/pi";
import { userContext } from "@/pages/_app";

function changeShippingAddress(props) {
  const { t } = useTranslation();
  const router = useRouter();
  const[user,setUser] = useContext(userContext);
  
  const [shippingAddressData, setShippingAddressData] = useState({
    firstName: "",
    address: "",
    pinCode: "",
    phoneNumber: "",
    city: "",
    country: "",
  });

  const checkForEmptyKeys = (obj) => {
    return Object.values(obj).some((value) => value.trim() === "");
  };

  const Submit = () => {
    if (checkForEmptyKeys(shippingAddressData)) {
      console.log(checkForEmptyKeys(shippingAddressData));
      props.toaster({ type: "error", message: "All fields are required" });
      return;
    }

    const data = { ...shippingAddressData };
    Api("post", "addShippingAddress", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setShippingAddressData({
            firstName: "",
            address: "",
            pinCode: "",
            phoneNumber: "",
            city: "",
            country: "",
          });
          if(user?.token){
              getShippingAddress();
          }
        
          props.toaster({ type: "success", message: res?.data?.message });
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const getShippingAddress = () => {
    props.loader(true);

    Api("get", "getShippingAddress", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setShippingAddressData(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  useEffect(() => {
    if (user?.token) {
    getShippingAddress();
    }
  }, []);

  return (
    <div className=" mt-20 flex items-center justify-center px-8 md:px-0">
      {/* -mt-16 md:-mt-24 pt-8 md:pt-14 */}
      <div className="h-full w-full flex flex-col justify-center items-end">
        <div className="w-full mx-auto min-w-[370px] max-w-[450px] h-full">
          <div className="flex w-full items-center justify-center h-full">
            <div className="flex w-full  px-3 flex-col justify-center items-center md:px-7  border rounded-xl shadow-xl">
              <p className="text-black     text-3xl font-bold my-5">
                {" "}
                {t("Shipping Address")}
              </p>
              <div className="mb-3 block flex-col md:flex w-full justify-start ">
                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange ">
                  <BiUserCircle className=" text-custom-gray h-5 w-5 ml-2" />
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-2 font-normal  text-base text-black outline-none"
                    type="text"
                    placeholder={t("First Name")}
                    required
                    value={shippingAddressData?.firstName}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        firstName: text.target.value,
                      });
                    }}
                  />
                </div>

                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                  <FaLocationArrow className=" text-custom-gray h-5 w-5 ml-2" />
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-2 font-normal  text-base text-black outline-none"
                    type="text"
                    placeholder={"Address"}
                    required
                    value={shippingAddressData?.address}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        address: text.target.value,
                      });
                    }}
                  />
                </div>
                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                  <PinDrop className=" text-custom-gray h-5 w-5 ml-2" />
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-2 font-normal  text-base text-black outline-none"
                    type="tel"
                    placeholder={t("Pin Code")}
                    required
                    value={shippingAddressData?.pinCode}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        pinCode: text.target.value.replace(/\D/g, ""),
                      });
                    }}
                  />
                </div>
                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                  <FaPhoneAlt className=" text-custom-gray h-5 w-5 ml-2" />
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-2 font-normal  text-base text-black outline-none"
                    type="tel"
                    placeholder={t("Phone number")}
                    required
                    value={shippingAddressData?.phoneNumber}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        phoneNumber: text.target.value.replace(/\D/g, ""),
                      });
                    }}
                  />
                </div>
                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                  <PiCity className=" text-custom-gray h-5 w-5 ml-2" />
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-2 font-normal  text-base text-black outline-none"
                    type="text"
                    placeholder={t("City")}
                    required
                    value={shippingAddressData?.city}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        city: text.target.value,
                      });
                    }}
                  />
                </div>
                <div className="mr-2 relative w-full  sm:pb-0 pb-1 flex rounded-2xl  justify-start items-center border outline-custom-orange mt-4">
                  <BiGlobe className=" text-custom-gray h-5 w-5 ml-2" />
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-2 font-normal  text-base text-black outline-none"
                    type="text"
                    placeholder={t("Country")}
                    required
                    value={shippingAddressData?.country}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        country: text.target.value,
                      });
                    }}
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center w-full items-center sm:my-5 my-1 mb-4">
                <button
                  onClick={Submit}
                  type="button"
                  className="text-white w-full rounded-2xl bg-custom-purple font-nunito text-[20px] md:py-3 py-2"
                >
                  {t("Update")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default changeShippingAddress;
