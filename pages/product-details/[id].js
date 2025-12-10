import GroceryCategories from "@/components/GroceryCatories";
import ShopFasterMarketplace from "@/components/ShopFasterMarketplace";
import SimilarProducts from "@/components/SimilarProducts";
import React, { useContext, useEffect, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { IoRemoveSharp } from "react-icons/io5";
import { IoAddSharp } from "react-icons/io5";
import { useRouter } from "next/router";
import { cartContext, favouriteContext, openCartContext, userContext } from "../_app";
import { Api } from "@/services/service";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart, FaCheck } from "react-icons/fa6";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import moment from "moment";
import Skeleton from "@mui/material/Skeleton";
import { useTranslation } from "react-i18next";
import { produce } from "immer";

function ProductDetails(props) {
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  const [productsId, setProductsId] = useState({});
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedImageList, setSelectedImageList] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [productReviews, setProductReviews] = useState([]);
  const [productList, SetProductList] = useState([]);
  const [cartData, setCartData] = useContext(cartContext);
  const [openCart, setOpenCart] = useContext(openCartContext);
  const [favourite,setFavourite] = useContext(favouriteContext);
  const [reviews, setReviews] = useState("product");
  const [productLoading, setProductLoading] = useState(false);
  const [isInCart, setIsInCart] = React.useState(false);
  const [availableQty, setAvailableQty] = React.useState(0);
  const { t } = useTranslation();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (router?.query?.id) {
      getProductById();
    }
  }, [router?.query?.id]);

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 1,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 1,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  useEffect(() => {
    if (cartData.length > 0) {
      const cartItem = cartData.find((f) => f._id === productsId?._id);
      if (cartItem) {
        setIsInCart(true);
        setAvailableQty(cartItem.qty);
      } else {
        setIsInCart(false);
        setAvailableQty(0);
      }
    } else {
      setIsInCart(false);
      setAvailableQty(0);
    }
  }, [cartData, productsId]);

 
  const getProductById = async () => {
    let url = `getProductByslug/${router?.query?.id}`;
    if (user?.token) {
      url = `getProductByslug/${router?.query?.id}?user=${user?._id}`;
    }

    props.loader(true);
    setProductLoading(true);

    Api("get", url, "", router).then(
      (res) => {
        props.loader(false);
        setProductLoading(false);
        console.log("res================>", res);

        const storedCart =
          JSON.parse(localStorage.getItem("addCartDetail")) || [];

        const existingProduct = storedCart.find(
          (item) => item._id === res.data._id
        );

        if (existingProduct) {
          res.data.qty = existingProduct.qty;
          res.data.total = existingProduct.total;
        } else {
          res.data.qty = 1;
          res.data.total = (res.data?.price_slot[0]?.our_price * res.data.qty).toFixed(2);
        }

        setProductsId(res.data);

        res.data?.varients[0].selected.forEach((ele) => {
          ele.request = 0;
        });

        setSelectedColor(res.data?.varients[0]);
        setSelectedImageList(res.data?.varients[0].image);
        setSelectedImage(res.data?.varients[0].image[0]);

        getproductByCategory(res.data.category?.slug, res.data._id);
        setProductReviews(res.data?.reviews);

        if (router.query.clientSecret) {
          setShowPayment(false);
          createProductRquest();
        }
      },
      (err) => {
        props.loader(false);
        setProductLoading(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const getproductByCategory = async (category_id, product_id) => {
    props.loader(true);
    setProductLoading(true);
    Api(
      "get",
      `getProductBycategoryId?category=${category_id}&product_id=${product_id}`,
      "",
      router
    ).then(
      (res) => {
        props.loader(false);
        setProductLoading(false);
        console.log("res================>", res);
        const sameItem = res.data.filter((f) => f._id !== router?.query?.id);
        SetProductList(sameItem);
      },
      (err) => {
        props.loader(false);
        setProductLoading(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  const updateLocalStorage = (favorites) => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  };
  
  useEffect(() => {
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      setFavourite(JSON.parse(storedFavorites));
    }
  }, []);

const addremovefavourite = () => {
  if (!user?.token) {
    props.toaster({ type: "success", message: "Login required" });
    return;
  }

  let data = {
    product: productsId?._id,
  };

  console.log(data);
  props.loader(true);
  
  Api("post", "addremovefavourite", data, router).then(
    (res) => {
      props.loader(false);
      console.log("res================>", res);
      if (res.status) { 
        props.toaster({ type: "success", message: res.data?.message });
        const isFavorite = favourite.some(fav => fav._id === productsId._id);
      
        if (!isFavorite) {
          setFavourite((prevFavorites) => {
            const updatedFavorites = [...prevFavorites, productsId];
            updateLocalStorage(updatedFavorites); 
            return updatedFavorites;
          });
        } else {

          setFavourite((prevFavorites) => {
            const updatedFavorites = prevFavorites.filter(fav => fav._id !== productsId._id);
            updateLocalStorage(updatedFavorites)
            return updatedFavorites;
          });
        }
      
        getProductById();
      } else {
        props.toaster({ type: "error", message: res?.data?.message });
      }
    },
    (err) => {
      props.loader(false);
      console.log(err);
      props.toaster({ type: "error", message: err?.message });
    }
  );
};

  const skeloton = () => {
    return (
      <div className="grid md:grid-cols-2 grid-cols-1 w-full gap-5">
        <div className="p-[10px] rounded-[15px] lg:w-full h-[200px] md:h-[400px]">
          <Skeleton
            variant="rectangular"
            style={{ borderRadius: "15px", width: "100%", height: "100%" }}
          />
        </div>

        <div className="flex justify-start items-start w-full">
          <div className="flex flex-col justify-start items-start w-full">
            <div className="flex justify-between items-center w-full">
              <Skeleton variant="text" width="80%" height={30} />
              <div className="w-[46px] h-[46px] bg-custom-offWhite rounded-full flex gap-2 px-2 justify-center items-center">
                <Skeleton variant="text" width={23} height={23} />
              </div>
            </div>

            <Skeleton variant="text" width="80%" height={30} />
            <Skeleton variant="text" width="80%" height={30} />
            <Skeleton variant="text" width="80%" height={30} />

            <div className="bg-custom-offWhite w-[100px] h-[32px] rounded-[8px] md:mt-5 mt-3 flex gap-2 px-2 items-center">
              <Skeleton variant="text" width={32} height={32} />
              <Skeleton variant="text" width={32} height={32} />
              <Skeleton variant="text" width={32} height={32} />
            </div>

            <div className="bg-custom-offWhite w-[100px] h-[32px] rounded-[8px] md:mt-5 mt-3 flex gap-2 px-2 items-center">
              <Skeleton variant="text" width={32} height={32} />
              <Skeleton variant="text" width={32} height={32} />
              <Skeleton variant="text" width={32} height={32} />
            </div>

            <Skeleton variant="text" width={120} height={60} />
          </div>
        </div>
      </div>
    );
  };

  if (!productsId?._id || productLoading) {
    return (
      <div className="bg-white w-full">
        <section className="bg-white w-full md:pt-10 pt-5 md:pb-10 pb-5 md:px-5 px-5">
          <div className="max-w-7xl  mx-auto w-full">{skeloton()}</div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white w-full">
      <section className="bg-white w-full md:pt-10 pt-5 md:pb-10 pb-5 md:px-5 px-5">
        <div className="max-w-7xl  mx-auto w-full">
          <div className="grid md:grid-cols-2 grid-cols-1 w-full gap-5">
            <div className="border border-black p-[10px] rounded-[15px]">
              <Carousel
                className="h-full w-full"
                responsive={responsive}
                autoPlay={false}
                infinite={true}
                arrows={true}
              >
                {selectedImageList?.map((item, i) => (
                  <div key={i} className="bg-white w-full md:h-[356px] :md:h-[180px]">
                    <img className="h-full w-full object-contain" src={item} />
                  </div>
                ))}
              </Carousel>
            </div>

            <div className="flex justify-start items-start w-full">
              <div className="flex flex-col justify-start items-start w-full">
                <div className="flex justify-between items-center w-full mt-6 mb-2">
                  <p className="text-black md:text-[32px] text-2xl font-semibold">
                    {productsId?.name}
                  </p>
                  <div
                    className=" rounded-full flex justify-center items-center cursor-pointer mb-2"
                    onClick={addremovefavourite}
                  >
                    {!productsId?.favourite && (
                      <FaRegHeart className="text-black w-[23px] h-[23px]" />
                    )}
                    {productsId?.favourite && (
                      <FaHeart className="text-red-700 w-[23px] h-[23px]" />
                    )}

                  </div>
                </div>

                <p className="text-custom-purple font-semibold md:text-2xl text-lg pt-5">
                  ${productsId?.price_slot[0]?.our_price}
                  <del className="text-custom-newGray font-normal text-base mx-3">
                    ${productsId?.price_slot[0]?.other_price}
                  </del>
                  <span className="text-custom-red font-medium text-base">
                  {Math.round(((productsId?.price_slot[0]?.other_price - productsId?.price_slot[0]?.our_price) * 100) / productsId?.price_slot[0]?.other_price)}

                    % OFF
                  </span>
                </p>

                {isInCart ? (
                  <div className="bg-custom-offWhite w-[100px] h-[32px] rounded-[8px] md:mt-5 mt-3 flex gap-2 px-2 items-center">
                    <div
                      className="h-[32px] w-[32px] bg-custom-purple rounded-[8px] rounded-r-none flex gap-2 px-2 justify-center items-center cursor-pointer"
                      onClick={() => {
                        if (productsId.qty > 1) {
                          const updatedProduct = {
                            ...productsId,
                            qty: productsId.qty - 1,
                            total: (
                              (productsId.price_slot[0]?.our_price || 0) *
                              (productsId.qty - 1)
                            ).toFixed(2),
                            selectedImage:
                              productsId.selectedImage ||
                              productsId.varients?.[0]?.image?.[0] ||
                              "",
                            selectedColor:
                              productsId.selectedColor ||
                              productsId.varients?.[0] ||
                              {},
                          };
                          setProductsId(updatedProduct);

                          const updatedCart = cartData.map((item) =>
                            item._id === updatedProduct._id
                              ? updatedProduct
                              : item
                          );
                          setCartData(updatedCart);
                          localStorage.setItem(
                            "addCartDetail",
                            JSON.stringify(updatedCart)
                          );
                        } else {
                          const updatedCart = cartData.filter(
                            (item) => item._id !== productsId._id
                          );
                          setCartData(updatedCart);
                          localStorage.setItem(
                            "addCartDetail",
                            JSON.stringify(updatedCart)
                          );
                          setIsInCart(false);
                          setAvailableQty(0);
                        }
                      }}
                    >
                      <IoRemoveSharp className="h-[15px] w-[15px] text-white" />
                    </div>

                    <p className="text-black md:text-xl text-lg font-medium text-center mx-3">
                      {productsId?.qty || 0}
                    </p>

                    <div
                      className="h-[32px] w-[32px] bg-custom-purple rounded-[8px] rounded-l-none flex gap-2 px-2 justify-center items-center cursor-pointer"
                      onClick={() => {
                        const updatedProduct = {
                          ...productsId,
                          qty: productsId.qty + 1,
                          total: (
                            (productsId.price_slot[0]?.our_price || 0) *
                            (productsId.qty + 1)
                          ).toFixed(2),
                          selectedImage:
                            productsId.selectedImage ||
                            productsId.varients?.[0]?.image?.[0] ||
                            "",
                          selectedColor:
                            productsId.selectedColor ||
                            productsId.varients?.[0] ||
                            {},
                        };
                        setProductsId(updatedProduct);

                        const updatedCart = cartData.map((item) =>
                          item._id === updatedProduct._id
                            ? updatedProduct
                            : item
                        );
                        setCartData(updatedCart);
                        localStorage.setItem(
                          "addCartDetail",
                          JSON.stringify(updatedCart)
                        );
                      }}
                    >
                      <IoAddSharp className="h-[15px] w-[15px] text-white" />
                    </div>
                  </div>
                ) : (
                  <button
                    className="bg-custom-purple w-[106px] h-[42px] rounded-[8px] text-white font-semibold text-xl md:mt-5 mt-4"
                    onClick={() => {
                      if (!productsId || !productsId._id) {
                        console.error("Invalid product data:", productsId);
                        return;
                      }

                      const existingCart = Array.isArray(cartData)
                        ? cartData
                        : [];
                      const existingProduct = existingCart.find(
                        (f) => f._id === productsId._id
                      );

                      if (!existingProduct) {
                        const newProduct = {
                          ...productsId,
                          qty: productsId.qty || 1,
                          total: (
                            (productsId.price_slot[0]?.our_price || 0) * (productsId.qty || 1)
                          ).toFixed(2),
                          selectedColor:
                            productsId.selectedColor ||
                            productsId.varients?.[0] ||
                            {},
                          selectedImage:
                            productsId.selectedImage ||
                            productsId.varients?.[0]?.image?.[0] ||
                            "",
                        };

                        const updatedCart = [...existingCart, newProduct];
                        setCartData(updatedCart);
                        localStorage.setItem(
                          "addCartDetail",
                          JSON.stringify(updatedCart)
                        );
                        console.log("Product added to cart:", newProduct);
                      } else {
                        console.log(
                          "Product already in cart:",
                          existingProduct
                        );
                      }
                      props.toaster({ type: "success", message: "Item added to cart" });
                      // setOpenCart(true);
                    }}
                  >
                    ADD
                  </button>
                )}




                {productsId.attributes?.some(
                  (attribute) => attribute.name === "color"
                ) && (
                  <div className="w-full">
                    <p className="text-custom-newBlacks font-semibold text-lg md:pt-5 pt-3 pb-3">
                      Select Colors
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      {productsId?.varients?.map((item, i) => (
                        <div
                          key={i}
                          className="md:w-[37px] w-[19px] md:h-[37px] h-[19px] rounded-full flex gap-2 px-2 justify-center items-center border border-black"
                          style={{ background: item?.color }}
                          onClick={() => {
                            item.selected.forEach((ele) => {
                              ele.request = 0;
                            });
                            setSelectedColor(item);
                            setSelectedImageList(item?.image);
                            setSelectedImage(item?.image[0]);
                          }}
                        >
                          {selectedColor?.color === item?.color && (
                            <FaCheck className="md:w-[18px] w-[11px] md:h-[15px] h-[8px] text-white" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="w-full bg-[#099FFC20] md:my-10 my-5 p-5">
            <div className="grid md:grid-cols-2 grid-cols-1 w-full gap-5">
              
              <div className="flex col-span-1 flex-col justify-start items-start">
                <p className="text-black md:text-2xl text-xl font-bold">
                  {t("About Product")}
                </p>
                <p className="text-black font-medium md:text-xl text-base pt-2">
                  {t("Short Description")} :{" "}
                  <span className="text-custom-newGray font-normal md:text-xl text-base">
                    {productsId?.short_description}
                  </span>
                </p>
              </div>
              <div className="flex col-span-1 flex-col justify-start items-start">
                <p className="text-black font-medium md:text-xl text-base">
                  {t("Country of Origin")} :{" "}
                  <span className="text-custom-newGray font-normal md:text-xl text-base">
                    {productsId?.origin}
                  </span>
                </p>
                <p className="text-black font-medium md:text-xl text-base pt-2">
                  {t("Self Life")} :{" "}
                  <span className="text-custom-newGray font-normal md:text-xl text-base">
                    {productsId?.selflife}
                  </span>
                </p>
                <p className="text-black font-medium md:text-xl text-base pt-2">
                  {t("Manufacturer Name")} :{" "}
                  <span className="text-custom-newGray font-normal md:text-xl text-base">
                    {productsId?.manufacturername}
                  </span>
                </p>
                <p className="text-black font-medium md:text-xl text-base pt-2">
                  {t("Manufacturer Address")} :{" "}
                  <span className="text-custom-newGray font-normal md:text-xl text-base">
                    {productsId?.manufactureradd}
                  </span>
                </p>
              </div>
             <div className="flex col-span-2 flex-col justify-start items-start"> 
             <p className="text-black font-medium md:text-xl text-base pt-2">
                  {t("Long Description")} :{" "}
                  <span className="text-custom-newGray font-normal md:text-xl text-base">
                    {productsId?.long_description}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white w-full md:pt-10">
            <p className="text-black text-xl font-bold md:mb-10 mb-5">
              {t("Similar Products")}
            </p>
            <div className="grid md:grid-cols-5 grid-cols-1 md:gap-0 gap-5">
              {productList.map((item, i) => (
                <div key={i} className="w-full md:mb-5">
                  <GroceryCategories
                    item={item}
                    i={i}
                    url={`/product-details/${item?.slug}`}
                    toaster={props.toaster}
                  />
                </div>
              ))}
            </div>
          </div>
{
  productsId?.rating && (
     <div className="pt-5">
            <p className="text-black text-xl font-bold">
              {t("Ratings & Reviews")}
            </p>
            <div className="w-full">
              <p className="text-black font-bold md:text-2xl text-base">
              {productsId?.rating ? productsId.rating.toFixed(1) : null}
                <span className="text-black font-normal md:text-base text-xs">
                  {" /5 "}
                </span>
              </p>

              {/* Reviews Grid Layout */}
              <div className="grid sm:grid-cols-1 md:grid-cols-4 gap-4">
                {productReviews?.map((item, i) => (
                  <div
                    key={i}
                    className="border-2 black-border p-3 rounded-lg shadow-lg"
                  >
                    <div className="pt-2 flex gap-2 px-2 justify-start items-center">
                      <div className="w-[40px] h-[40px] bg-[#0372F6] rounded-full flex gap-2 px-2 justify-center items-center">
                        <p className="text-white text-[18px] font-bold">
                          {item?.posted_by?.username?.charAt(0).toUpperCase()}
                        </p>
                      </div>
                      <div className="ml-5">
                        <div className="flex">
                          <p className="text-black font-normal text-[16px]">
                            {item?.posted_by?.username}
                          </p>
                        </div>
                        <p className="text-black font-normal text-xs">
                          {moment(item?.createdAt).format("MMM DD, YYYY")}
                        </p>
                      </div>
                    </div>

                    <p className="text-black font-normal text-base pt-5">
                      {item?.description}
                    </p>

                    <div className="pt-5 flex gap-2 px-2">
                      <Box
                        sx={{
                          width: 200,
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Rating
                          name="text-feedback"
                          value={item?.rating}
                          readOnly
                          precision={0.5}
                          emptyIcon={
                            <StarIcon
                              style={{ opacity: 0.55 }}
                              fontSize="inherit"
                            />
                          }
                        />
                        <Box className="text-black" sx={{ ml: 2 }}>
                          {item?.rating}
                        </Box>
                      </Box>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
  )
}
         
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;
