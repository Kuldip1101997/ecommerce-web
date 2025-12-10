import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { TiArrowSortedUp } from "react-icons/ti";
import { useContext } from "react";
import {
  cartContext,
  languageContext,
  favouriteContext,
  openCartContext,
  userContext,
} from "@/pages/_app";
import Swal from "sweetalert2";
import { Api } from "@/services/service";
import { Drawer, IconButton, Button } from "@mui/material";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { FiSearch } from "react-icons/fi";
import {
  IoAddSharp,
  IoCloseCircleOutline,
  IoList,
  IoRemoveSharp,
} from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";
import { GoClock } from "react-icons/go";
import { IoMdClose } from "react-icons/io";
import GroceryCategories from "./GroceryCatories";
import { produce } from "immer";
import { RxCrossCircled } from "react-icons/rx";
import { MdEditLocation, MdOutlineShoppingCart } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { RxCross2 } from "react-icons/rx";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import Select from 'react-select'
import countryList from 'react-select-country-list'

const Navbar = (props) => {
  const { t } = useTranslation();
  // console.log(props)
  const [navbar, setNavbar] = useState(false);
  const [showHover, setShowHover] = useState(true);
  const [showSub, setShowSub] = useState("");
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  const [services, setServices] = useState([]);
  const [list, setList] = useState([
    { href: "/profile", title: "Profile" },
    { href: "/history", title: "History" },
  ]);
  const [currentCity, setCurrentCity] = useState("");
  const timeoutRef = useRef(null);

  const [showCategory, setShowCategory] = React.useState(false);
  const [showCategory1, setShowCategory1] = React.useState(false);

  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const [serchData, setSearchData] = useState("");
  const [productsList, setProductsList] = useState([]);

  const [mobileMenu, setMobileMenu] = useState(false);
  const [favourite, setFavourite] = useContext(favouriteContext);
  const [CartTotal, setCartTotal] = useState(0);
  const [openCart, setOpenCart] = useContext(openCartContext);
  const [CartItem, setCartItem] = useState(0);
  const [cartData, setCartData] = useContext(cartContext);
  const [showcart, setShowcart] = useState(false);

  const [shippingAddressData, setShippingAddressData] = useState({
    firstName: "",
    address: "",
    pinCode: "",
    phoneNumber: "",
    city: "",
    country: "",
  });
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [deliveryPartnerTip, setDeliveryPartnerTip] = useState(0);
  const [mainTotal, setMainTotal] = useState(0);
  const [productList, SetProductList] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const options = useMemo(() => countryList().getData(), [])
  console.log(options);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchData(value);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      if (value) {
        getproductBySearchCategory(value);
      } else {
        setProductsList([]);
      }
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (user.token) {
      const storedFavorites = localStorage.getItem('favorites');
      if (storedFavorites) {
        setFavourite(JSON.parse(storedFavorites));
      }
    }

  }, []);

  useEffect(() => {
    if (cartData?.length > 0) {
      getproductByCategory();
    }
  }, []);

  const getproductByCategory = async () => {
    props.loader(true);
    Api(
      "get",
      `getProductBycategoryId?category=${cartData[0]?.category.slug}&product_id=${cartData[0]?._id}`,
      "",
      router
    ).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        // const sameItem = res.data.filter(f => f._id !== router?.query?.id)
        SetProductList(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const getproductBySearchCategory = async (text) => {
    let parmas = {};
    let url = `productsearch?key=${text}`;

    Api("get", url, "", router, parmas).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setProductsList(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const closeDrawer = async () => {
    setShowCategory(false);
  };

  const closeDrawers = async () => {
    setOpenCart(false);
  };

  const openDrawer = async () => {
    setShowCategory(true);
  };

  const closeDrawer1 = async () => {
    inputRef1.current.blur();
    setTimeout(() => {
      setShowCategory1(false);
    }, 500);
  };

  useEffect(() => { }, [user]);

  useEffect(() => {
    const sumWithInitial = cartData?.reduce(
      (accumulator, currentValue) =>
        accumulator + Number(currentValue?.total || 0),
      0
    );
    const sumWithInitial1 = cartData?.reduce(
      (accumulator, currentValue) =>
        accumulator + Number(currentValue?.qty || 0),
      0
    );
    setCartItem(sumWithInitial1);
    setCartTotal(sumWithInitial);
    setMainTotal(sumWithInitial + deliveryCharge + deliveryPartnerTip);
  }, [cartData, openCart]);


  const emptyCart = async () => {
    setOpenCart(false);
    const result = await Swal.fire({
      title: t('Are you sure?'),
      text: t('Do you really want to empty the cart?'),
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: t('Yes, empty it!'),
      cancelButtonText: t('No'),
      width: "400px"
    });

    if (result.isConfirmed) {
      setCartData([]);
      localStorage.removeItem("addCartDetail");
    } else {
      setOpenCart(true);
    }
  };


  const cartClose = (item, i) => {
    const nextState = produce(cartData, (draftState) => {
      if (i !== -1) {
        draftState.splice(i, 1);
      }
    });
    setCartData(nextState);
    localStorage.setItem("addCartDetail", JSON.stringify(nextState));
  };

  useEffect(() => {
    if (router.query.clientSecret) {
      setShowPayment(false)
      createProductRquest()
    }
  }, [router]);


  const payPalPayment = (e) => {
    e.preventDefault();
    setShowPayment(true);
  }

  const createProductRquest = () => {
    // console.log(shippingAddressData);

    // if (e) {
    //   e.preventDefault();
    // }

    let data = [];
    let cart = localStorage.getItem("addCartDetail");
    let d = JSON.parse(cart);
    console.log("d=.-----", d);
    d.forEach((element) => {
      console.log("image", element.selectedColor?.selectedImage);

      console.log("image =>------------", element?.selectedImage);
      data.push({
        product: element?._id,
        image: [element.selectedColor?.selectedImage || element?.selectedImage],
        color: element.selectedColor?.color || "",
        total: element.total,
        price: element.price_slot[0]?.our_price,
        qty: element.qty,
        seller_id: element.userid,
      });
    });
    let newData = {
      productDetail: data,
      total: CartTotal.toFixed(2),
      shipping_address: shippingAddressData,
    };
    console.log(data);
    console.log(newData);
    props.loader(true);
    Api("post", "createProductRequest", newData, router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        if (res.status) {
          setCartData([]);
          setCartTotal(0);
          setShowcart(false);
          localStorage.removeItem("addCartDetail");
          props.toaster({ type: "success", message: res.data?.message });
          router.push("/orders");
        } else {
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        setShowcart(false);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const getShippingAddress = useCallback(() => {

    if (!user?.token) {
      return props.toaster({
        type: "error", message: "Failed fetch shipping address",
      });
    }
    props.loader(true);

    Api("get", "getShippingAddress", "", router)
      .then((res) => {
        props.loader(false);
        console.log("res================>", res);
        setShippingAddressData(res?.data || {});
      })
      .catch((err) => {
        props.loader(false);
        console.log(err);
        props.toaster({
          type: "error",
          message: err?.message || "Failed to fetch shipping address",
        });
      });
  }, [router, props.loader, props.toaster]);

  useEffect(() => {
    if (user?.token) {
      getShippingAddress();
    }
  }, [user?.token]);

  const formatShippingAddress = (data) => {
    if (!data) return t("No Address Available");

    const addressParts = [
      data?.firstName,
      data?.address,
      data?.pinCode,
      data?.phoneNumber,
      data?.city,
      data?.country,
    ].filter(Boolean);

    let fullAddress = addressParts.join(", ");

    if (fullAddress.length > 50) {
      const cutoff = fullAddress.lastIndexOf(" ", 50);
      fullAddress = fullAddress.slice(0, cutoff !== -1 ? cutoff : 50) + "...";
    }

    return fullAddress;
  };

  return (
    <>
      <nav
        className={`flex flex-col justify-center min-h-max h-auto  bg-white w-full z-50 md:p-0 p-3`}
      >
        <div className="w-full md:border-b border-b-0 border-b-gray-400 ">
          <div className="max-w-7xl md:px-5 mx-auto w-full">
            <div className="">
              <div
                className={` flex items-center justify-between md:py-4 py-0 text-sm md:px-0 px-0 max-w-full`}
              >
                <div className="md:flex gap-1 items-center text-xl justify-center font-bold hidden">
                  <img
                    onClick={() => {
                      router.push("/");
                    }}
                    className="md:w-[53px] w-[53px] h-[53px] object-contain cursor-pointer"
                    src="/logo.png"
                    alt="Aneudy Cell Logo"
                  />
                </div>

                <div className="hidden md:flex  font-medium">
                  <div className="relative flex justify-end w-full">
                    <input
                      value={serchData}
                      onChange={handleInputChange}
                      type="text"
                      ref={inputRef2}
                      placeholder={t("Search for items...")}
                      className="w-[300px] lg:w-[455px] bg-custom-lightGray outline-none h-[42px] px-5 rounded-[2px] text-black font-medium text-sm flex justify-start items-center text-start pr-10" // Added padding-right for the search icon
                    />
                    {serchData && ( // Conditionally render the cross icon
                      <div
                        onClick={() => setSearchData('')}
                        className="absolute right-10 top-1/2 transform -translate-y-1/2 cursor-pointer" // Positioning the cross icon
                      >
                        <RxCross2 className="md:h-4 mx-1 md:w-4 w-3 h-3 font-bold text-black" />
                      </div>
                    )}
                    <div
                      className="absolute right-0 w-[42px] h-[42px] bg-custom-purple cursor-pointer flex justify-center items-center rounded-[2px] rounded-l-none"
                      onClick={() => {
                        if (serchData) {
                          getproductBySearchCategory(serchData);
                          router.push(`/searchResult?query=${serchData}`);
                        }
                      }}
                    >
                      <FiSearch className="w-[24px] h-[24px] text-white" />
                    </div>
                  </div>
                </div>

                <div className="md:flex hidden gap-5">
                  <ul className="hidden md:flex gap-6  font-medium">
                    <li
                      className="cursor-pointer flex gap-2 items-center justify-center relative" // Added relative here
                      onClick={() => {
                        router.push("/favourite");
                      }}
                    >
                      <FaRegHeart className="relative text-black text-2xl md:text-2xl cursor-pointer" />
                      {favourite.length > 0 && (
                        <div className="absolute bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center -top-5 -right-1 md:w-5 md:h-5 md:top-3 md:right-24 text-[10px]">
                          {favourite.length}
                        </div>
                      )}
                      <span className="text-black text-xs font-medium">
                        {t("Wishlist")}
                      </span>
                    </li>
                    <li
                      className="cursor-pointer flex gap-2 items-center justify-center relative"
                      onClick={() => {
                        setOpenCart(true);
                        setMobileMenu(!mobileMenu);
                      }}
                    >
                      <FiShoppingCart className="relative w-[24px] h-[24px] text-black" />
                      <span className="text-black text-xs font-medium">
                        {t("My cart")}
                      </span>
                      {cartData.length > 0 && (
                        <div className="absolute bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center -top-1 -right-1 md:w-5 md:h-5 md:top-3 md:right-12 text-[10px]">
                          {cartData.length}
                        </div>
                      )}
                    </li>
                  </ul>

                  <div className="md:flex hidden justify-start items-center">
                    {user?.token === undefined && (
                      // <div className="bg-custom-purple text-white  h-[40px] w-[40px] rounded-full md:flex justify-center items-center hidden" onClick={() => { router.push("/auth/signIn") }}>
                      //   <LuLogIn className="text-white text-xl" />
                      // </div>
                      <p
                        className="text-black text-xs font-normal cursor-pointer"
                        onClick={() => {
                          router.push("/auth/signIn");
                        }}
                      >
                        {t("Sign in")}
                      </p>
                    )}

                    {user?.token !== undefined && (
                      <div
                        className="bg-custom-purple text-white  h-[40px] w-[40px] rounded-full  items-center justify-center md:justify-self-end cursor-pointer md:flex hidden relative group"
                        onClick={() => {
                          setShowHover(true);
                        }}
                      >
                        <p className="font-bold text-white text-base	text-center capitalize">
                          {user?.username?.charAt(0).toUpperCase()}
                        </p>
                        {showHover && (
                          <div
                            className={` lg:absolute top-4 right-0 lg:min-w-[250px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block md:z-40`}
                          >
                            <div className="bg-custom-purple  lg:shadow-inner z-10 rounded-md lg:mt-8 shadow-inner">
                              <TiArrowSortedUp
                                className={`group-hover:lg:block lg:hidden h-5 w-5 text-custom-purple  absolute top-5 right-0`}
                              />

                              <ul>


                                <li className="px-5 shadow-inner feature1  py-2">
                                  <div
                                    className="block px-5 py-1  pl-0 text-white text-left font-semibold text-base"
                                    aria-current="page"
                                    onClick={() => {
                                      router.push("/orders");
                                    }}
                                  >
                                    {t("My Order")}
                                  </div>
                                </li>
                                <li className="px-5 shadow-inner feature1  py-2">
                                  <div
                                    className="block px-5 py-1  pl-0 text-white text-left font-semibold text-base"
                                    aria-current="page"
                                    onClick={() => {
                                      router.push("/MyProfile");
                                    }}
                                  >
                                    {t("My Profile")}
                                  </div>
                                </li>
                                <li className="px-5 shadow-inner feature1 py-2">
                                  <div
                                    onClick={() => {
                                      Swal.fire({
                                        title: t("Are you sure?"), // Call t() directly
                                        text: t("Do you want to signout?"), // Call t() directly

                                        showCancelButton: true,
                                        cancelButtonColor: "#d33",
                                        confirmButtonColor: "#1E90FF",
                                        confirmButtonText: t("Yes"), // Call t() directly
                                        cancelButtonText: t("No"),
                                        width: "350px", // Call t() directly
                                      }).then(function (result) {
                                        if (result.isConfirmed) {
                                          setUser({});
                                          setShowHover(false);
                                          localStorage.removeItem("userDetail");
                                          localStorage.removeItem("token");
                                          setShippingAddressData({
                                            firstName: "",
                                            address: "",
                                            pinCode: "",
                                            phoneNumber: "",
                                            city: "",
                                            country: "",
                                          });
                                          router.push("/auth/signIn");
                                        }
                                      });
                                    }}
                                    className="block px-5 py-1 pl-0 text-white text-left font-semibold text-base"
                                    aria-current="page"
                                  >
                                    {t("Sign out")}
                                  </div>
                                </li>


                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="md:hidden flex">
                <div className="flex gap-1 items-center text-xl justify-center font-bold">
                  <img
                    onClick={() => {
                      router.push("/");
                    }}
                    className="md:w-[165px] w-[130px] h-[43px] object-contain cursor-pointer"
                    src="/logo.png"
                    alt="MarketPlace Logo"
                  />
                </div>

                <div className="border border-custom-purple rounded-[20px] h-[38px] w-full mx-5 flex justify-start items-center overflow-hidden">
                  {/* <IoIosSearch className="w-5 h-5 text-[#00000060] ml-2" /> */}
                  <p
                    type="text"
                    ref={inputRef1}
                    placeholder={t("Search for items...")}
                    onClick={() => {
                      setShowCategory1(true);
                      setTimeout(() => {
                        inputRef2.current.focus();
                      }, 200);
                    }}
                    className="bg-white min-w-32 justify-start items-center px-3 h-10 w-full rounded-[62px] outline-none flex  text-black text-xs font-normal"
                  >
                    {" "}
                    {serchData || t("Search for items...")}
                  </p>
                </div>

                <div
                  className="cursor-pointer flex gap-2 items-center justify-center relative" // Added relative here
                  onClick={() => {
                    router.push("/favourite");
                  }}
                >
                  <FaRegHeart className="relative text-black text-2xl md:text-2xl cursor-pointer" />
                  {favourite.length > 0 && (
                    <div className="absolute bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center top-5 -right-1  text-[10px]">
                      {favourite.length}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      </nav>

      <Drawer
        className=""
        open={openCart}
        onClose={closeDrawers}
        anchor={"right"}
      >
        <div className={`md:w-[700px] w-[330px] relative bg-custom-sky md:h-full py-5 md:px-10 px-5 h-fit pb-20
          ${!cartData.length ? "h-full " : "h-full"} 
          ${cartData.length > 1 ? "pb-20" : "pb-40"}
          `}>
          <div className="bg-white w-full rounded-[5px] boxShadows md:p-5 p-2 flex justify-between items-center">
            <div
              className="flex justify-start items-center gap-1 cursor-pointer"
              onClick={() => {
                setOpenCart(false);
              }}
            >
              <IoIosArrowBack className="md:w-[38px] w-[28px] md:h-[31px] h-[21px] text-black" />
              <p className="text-black md:text-2xl text-base font-bold">
                {t("Your Cart")}
              </p>
            </div>
            {cartData?.length !== 0 && (
              <button
                className="text-white font-medium text-base bg-custom-purple rounded-[12px] md:h-[50px] h-[40px] md:w-[112px] w-[105px]"
                onClick={() => {
                  emptyCart();
                }}
              >
                {" "}
                {t("Empty Cart")}
              </button>
            )}
          </div>

          {cartData?.length !== 0 && (
            <div className="bg-white w-full rounded-[5px] boxShadows md:p-5 p-2 mt-5">
              <div className="flex justify-start items-center gap-5">
                <div className="w-[50px] h-[39px] rounded-[8px] bg-custom-purple flex justify-center items-center">
                  <GoClock className="text-white w-[38px] h-[29px]" />
                </div>
                <p className="text-black font-semibold text-xl">{t("Items")}</p>
              </div>

              {cartData?.map((item, i) => (
                <div
                  key={i}
                  className="grid md:grid-cols-9 grid-cols-1 w-full md:gap-5 mt-5"
                >
                  <div className="flex justify-start items-start col-span-4 md:gap-0 gap-2">
                    <img
                      className="md:w-[125px] md:h-[94px] w-[50px] h-[50px] object-contain"
                      src={item?.selectedImage || item?.image}
                    />
                    <div className="pt-2">
                      <p className="text-black font-semibold text-base ms-4">
                        {item?.name}
                      </p>
                      {/* <p className="text-custom-newGrayColors font-normal text-sm pt-2">500 g</p> */}
                    </div>
                    <div className="flex md:justify-center justify-start md:items-center items-start col-span-2 md:mt-0 mt-2 md:hidden">
                      <p className="text-black font-semibold text-base">
                        ${item?.price_slot[0]?.our_price} DP
                        <del className="text-custom-red font-normal text-xs ml-2">
                          ${item?.price_slot[0]?.other_price} DP

                        </del>
                      </p>
                      <IoMdClose
                        className="w-[22px] h-[22px] text-custom-newGray ml-2 cursor-pointer"
                        onClick={() => {
                          cartClose(item, i);
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex justify-center items-center col-span-3 md:mt-0 mt-5">
                    <div className="bg-custom-offWhite w-[153px] h-[39px] rounded-[8px] flex justify-center items-center">
                      <div
                        className="h-[39px] w-[51px] bg-custom-purple cursor-pointer rounded-[8px] rounded-r-none	 flex justify-center items-center"
                        onClick={() => {
                          if (item.qty > 1) {
                            const nextState = produce(cartData, (draft) => {
                              draft[i].qty = draft[i].qty - 1;
                              draft[i].total = (
                                draft[i]?.price_slot[0]?.our_price * draft[i].qty
                              ).toFixed(2);
                            });
                            setCartData(nextState);
                            localStorage.setItem(
                              "addCartDetail",
                              JSON.stringify(nextState)
                            );
                          }
                        }}
                      >
                        <IoRemoveSharp className="h-[30px] w-[30px] text-white" />
                      </div>
                      <p className="text-black md:text-xl text-lg font-medium text-center mx-5">
                        {item?.qty}
                      </p>
                      <div
                        className="h-[39px] w-[51px] bg-custom-purple cursor-pointer rounded-[8px] rounded-l-none flex justify-center items-center"
                        onClick={() => {
                          const nextState = produce(cartData, (draft) => {
                            draft[i].qty = draft[i].qty + 1;
                            draft[i].total = (
                              draft[i]?.price_slot[0]?.our_price * draft[i].qty
                            ).toFixed(2);
                          });
                          setCartData(nextState);
                          localStorage.setItem(
                            "addCartDetail",
                            JSON.stringify(nextState)
                          );
                        }}
                      >
                        <IoAddSharp className="h-[30px] w-[30px] text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="md:flex md:justify-center justify-start md:items-center items-start col-span-2 md:mt-0 mt-5 hidden">
                    <p className="text-black font-semibold text-base">
                      ${item?.price_slot[0]?.our_price} DP
                      <del className="text-custom-red font-normal text-xs ml-2">
                        ${item?.price_slot[0]?.other_price} DP
                      </del>
                    </p>
                    <IoMdClose
                      className="w-[22px] h-[22px] text-custom-newGray ml-2 cursor-pointer"
                      onClick={() => {
                        cartClose(item, i);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {cartData?.length !== 0 && (
            <div className="bg-white w-full rounded-[5px] boxShadows md:p-5 px-2 pt-2 mt-5">
              <div className="flex justify-between items-center w-full">
                <p className="text-custom-purple font-normal text-base">
                  {t("Item Total")}
                </p>
                <p className="text-custom-purple font-normal text-base">
                  ${CartTotal} DP
                </p>
                {/* <del className="font-normal text-base text-custom-grayColors mr-5">₹941</del> */}
              </div>

              <div className="flex justify-between items-center w-full">
                <p className="text-custom-red font-normal text-base">
                  {t("Delivery Fee")}
                </p>
                <p className="text-custom-red font-normal text-base">
                  ${deliveryCharge} DP
                </p>
              </div>

              {shippingAddressData &&
                user?.token &&
                (shippingAddressData.firstName ||
                  shippingAddressData.address ||
                  shippingAddressData.city ||
                  shippingAddressData.country) && (
                  <div className="flex flex-col justify-between items-center w-full pt-3 border-b border-b-[#97999B80] md:pb-5 pb-3">
                    <div className="flex justify-between items-center w-full">
                      <p className="text-custom-purple">
                        {t("Shipping Address")}
                      </p>
                      <div>
                        <div

                          className="flex items-center cursor-pointer"
                        >
                          <MdEditLocation className="text-sm " />
                          <p className="max-w-xs text-sm md:truncate">
                            {formatShippingAddress(shippingAddressData)}
                          </p>
                        </div>
                        <div className="flex justify-end "

                        >
                          <p className="text-sm cursor-pointer hover:underline"
                            onClick={() => {
                              setOpenCart(false);
                              setShowcart(true);
                            }}>{t("Change shipping address")}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

              {/* <div className="flex justify-between items-center w-full pt-3 border-b border-b-[#97999B80] pb-5">
              <p className="text-custom-grayColors font-normal text-base">Delivery Partner Tip</p>
              <p className="font-normal text-base text-custom-purple">₹{deliveryPartnerTip}</p>
            </div> */}

              <div className="flex justify-between items-center w-full md:pt-5 pt-3">
                <p className="text-custom-purple font-normal text-base">
                  {t("Total Payable")}
                </p>
                <p className="text-custom-purple font-medium text-base">
                  ${mainTotal} DP
                </p>
              </div>
            </div>
          )}

          {/* {productList.map((item, i) => (
            <GroceryCategories item={item} i={i} />
          ))} */}

          {cartData?.length !== 0 && (
            <button
              className="bg-custom-purple h-[50px] rounded-[12px] w-full font-semibold text-white text-base text-center mt-5 mb-8"
              onClick={() => {
                if (cartData?.length === 0) {
                  props.toaster({
                    type: "warning",
                    message: "Your cart is empty",
                  });
                  return;
                }
                setShowcart(true);
                if (!shippingAddressData?.address || !user?.token) {
                  setShowPayment(false);
                  setOpenCart(false);
                  return;
                }
                setShowPayment(true);
                // createProductRquest();
                setOpenCart(false);
              }}
            >
              {t("CONTINUE TO PAY")} ${CartTotal} DP
            </button>
          )}

          {cartData?.length === 0 && (
            <div className="bg-white w-full rounded-[5px]  md:p-5 p-2 mt-5 text-center">
              <MdOutlineShoppingCart className="text-custom-purple text-5xl mx-auto mb-4" />
              <p className="text-custom-purple font-semibold text-xl">
                {t("Your cart is empty")}
              </p>
              {/* <p className="text-custom-newGrayColors text-sm mt-2">
              Looks like you haven't added any items to your cart yet. Start shopping now!
            </p> */}
              <button
                className="bg-custom-purple text-white text-xl font-medium rounded-[12px] md:w-[200px] w-full mt-5 py-3"
                onClick={() => {
                  setOpenCart(false);
                  router.push("/categories/all");
                }}
              >
                {t("Start Shopping")}
              </button>
            </div>
          )}
        </div>
      </Drawer>

      {showcart && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
          <div className="relative w-[300px] md:w-[360px] h-auto  bg-white rounded-[15px] m-auto">
            <div
              className="absolute top-2 right-2 p-1 rounded-full  text-black w-8 h-8 cursor-pointer"
              onClick={() => {
                setShowcart(false); setShowPayment(false);
              }}
            >
              <RxCrossCircled className="h-full w-full font-semibold " />
            </div>

            <form className="px-5 py-5" onSubmit={payPalPayment} >
              {/* onSubmit={createProductRquest} */}
              {showPayment && <p className='text-black font-bold text-2xl mb-5'>{t("PayPal Payment")}</p>}

              {!showPayment && <div className='w-full'>
                <p className="text-black font-bold text-2xl mb-5">
                  {t("Shipping Address")}
                </p>

                <div className="w-full">
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5"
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

                <div className="w-full">
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5"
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

                <div className="w-full">
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5"
                    type="text"
                    placeholder={t("Pin Code")}
                    required
                    value={shippingAddressData?.pinCode}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        pinCode: text.target.value,
                      });
                    }}
                  />
                </div>

                <div className="w-full">
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5"
                    type="text"
                    placeholder={t("Phone number")}
                    required
                    value={shippingAddressData?.phoneNumber}
                    onChange={(text) => {
                      setShippingAddressData({
                        ...shippingAddressData,
                        phoneNumber: text.target.value,
                      });
                    }}
                  />
                </div>

                <div className="w-full">
                  <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5"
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

                <div className="w-full">
                  {/* <input
                    className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5"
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
                  /> */}

                  <Select className='md:!min-h-[50px] min-h-[40px] mb-5' placeholder='Country' options={options}
                    value={shippingAddressData?.country}
                    required
                    onChange={(text) => {
                      console.log(text)
                      let c = { ...text }
                      setShippingAddressData({
                        ...shippingAddressData,
                        country: text,
                      });
                    }} />
                </div>

                <div className="flex md:justify-start justify-center">
                  <button
                    className="bg-custom-purple w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base"
                    type="submit"
                  >
                    {t("Place Order")}
                  </button>
                </div>
              </div>}

              {showPayment && <PayPalButtons
                createOrder={(data, actions) => {
                  return actions.order.create({
                    intent: "CAPTURE",
                    purchase_units: [
                      {
                        amount: {
                          value: CartTotal, // Set the transaction amount
                        },
                      },
                    ],
                    payer: {
                      name: {
                        given_name: shippingAddressData?.firstName,
                        surname: shippingAddressData?.firstName,
                      },
                      phone: {
                        phone_type: "MOBILE",
                        phone_number: {
                          national_number: shippingAddressData?.phoneNumber,
                        },
                      },
                      address: {
                        address_line_1: shippingAddressData?.address,
                        address_line_2: shippingAddressData?.address,
                        admin_area_1: shippingAddressData?.city,
                        admin_area_2: shippingAddressData?.city,
                        postal_code: shippingAddressData?.pinCode,
                        country_code: shippingAddressData?.country?.value,
                      },
                      email_address: user?.email,
                    },

                  });
                }}
                onApprove={(data, actions) => {
                  return actions.order.capture().then((details) => {
                    createProductRquest()
                    // alert(`Transaction completed by ${details.payer.name.given_name}`);
                  });
                }}
              />}
            </form>
          </div>
        </div>
      )}

      <Drawer open={showCategory1} anchor="top" onClose={closeDrawer1}>
        <div className="max-w-7xl  mx-auto w-full  relative">
          <div className="flex items-center justify-between border-b border-custom-newLightGray p-5 gap-5">
            <input
              type="text"
              ref={inputRef2}
              value={serchData}
              // onChange={handleInputChange}
              onChange={(text) => {
                setSearchData(text.target.value);
                if (text.target.value) {
                  getproductBySearchCategory(text.target.value);
                } else {
                  setProductsList([]);
                }
              }}
              placeholder={t("Search for products...")}
              className="bg-custom-lightGray px-5 h-10 w-full rounded-[62px] outline-none  text-black"
            />
            <IconButton
              variant="text"
              color="blue-gray"
              onClick={() => {
                setShowCategory1(false);
                setSearchData("");
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </IconButton>
          </div>
          <div>
            <section className="w-full ">
              <div className="max-w-7xl mx-auto w-full md:px-0 px-5 md:py-5 py-5">
                <p className="md:text-[48px] text-2xl text-black font-normal text-center">
                  {t("Products")}
                </p>
                <div className="md:py-10 py-5 grid md:grid-cols-4 grid-cols-1 gap-5 w-full">
                  {productsList.map((item, i) => (
                    <div
                      key={i}
                      className="w-full"
                      onClick={() => {
                        setShowCategory1(false);
                        setSearchData("");
                        setProductsList([]);
                      }}
                    >
                      <GroceryCategories
                        item={item}
                        i={i}
                        url={`/product-details/${item?.slug}`}
                        toaster={props.toaster}
                      />
                    </div>
                  ))}
                </div>
                {productsList?.length === 0 && (
                  <p className="text-2xl text-black font-normal text-center">
                    {t("No Products")}
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>
      </Drawer>
    </>
  );
};

export default Navbar;
