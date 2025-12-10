// import { asstes } from "../assets/assets";
import { Api } from "@/services/service";
import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

function MainHeader(props) {
  const {t} = useTranslation();
  const router = useRouter();
  const [userDetail, setUserDetail] = useState({
    subscriber: "",
  });

  const addSubscriber = (e) => {
    e.preventDefault();
    props.loader(true);
    const data = {
      email: userDetail?.subscriber,
      // type: ""
    }
    Api("post", "add-subscriber", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);
        if (res?.status) {
          setUserDetail({
            subscriber: "",
          });
          props.toaster({ type: "success", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
      }
    );
  };

  return (
    <div className="bg-custom-sky bg-cover bg-no-repeat w-full md:h-[477px]">
      <div className="grid md:grid-cols-2 grid-cols-1 w-full gap-5 max-w-7xl md:px-5 mx-auto h-full">
        <div className=" mt-8 md:mt-0 flex flex-col justify-center items-start md:p-0 p-5 md:pb-0 pb-16">
          <p className="md:text-[55px] text-2xl font-bold text-white md:leading-[60px]">{t("Don’t miss our daily amazing deals.")}</p>
          <p className="text-white font-medium md:text-xl text-base	pt-5">
          {t("Save up to 60% off on your first order")}
          </p>
          <form className="flex items-center relative pt-5 w-full" onSubmit={addSubscriber}>
            <p className="absolute pl-2"><FiSend /></p>
            <input
              type="email"
              placeholder={t("Enter your email address")}
              className="text-black font-medium md:text-sm text-[11px] md:h-[52px] h-[40px] md:w-[350px] w-full md:pr-10 md:pl-10  pl-8 outline-none"
              pattern="[^@\s]+@[^@\s]+\.[^@\s]+" title="Invalid email address"
              required={true}
              value={userDetail.subscriber}
              onChange={(text) => {
                setUserDetail({ ...userDetail, subscriber: text.target.value });
              }} />
            <button className=" bg-custom-purple md:h-[52px] h-[40px] px-2 md:px-5 text-white font-semibold text-base" type='submit'>
            {t("Subscribe")}</button>
          </form>
        </div>
        <div className="md:flex hidden justify-center items-center">
          <img className="w-full h-full object-contain" src="/backgroundImg.png" />
        </div>
      </div>

    </div>
  );
}

export default MainHeader;
