import { Api } from "@/services/service";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { RxCrossCircled } from "react-icons/rx";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@mui/material";
import { FaChevronDown } from "react-icons/fa";
import Invoice from "@/components/Invoice";

function Orders(props) {
  const router = useRouter();
  const { t } = useTranslation();
  const [ordersData, setOrdersData] = useState([]);
  const [showReviews, setShowReviews] = useState(false);
  const [reviewsData, setReviewsData] = useState({
    description: "",
    reviews: 0,
  });
  const [productId, setProductId] = useState("");
  const [reviews, setReviews] = useState("product");
  const [sellerId, setSellerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    getProductRequestByUser();
  }, []);

  const getProductRequestByUser = async () => {
    props.loader(true);
    setLoading(true);
    try {
      const res = await Api("get", "getProductRequestbyUser ", "", router);
      props.loader(false);
      setLoading(false);
      console.log("API Response:", res);
      if (res.data) {
        setOrdersData(res.data);
      } else {
        console.error("No data found in response");
      }
    } catch (err) {
      props.loader(false);
      setLoading(false);
      console.error(err);
      props.toaster({ type: "error", message: err?.message });
    }
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const createProductRequest = async (e) => {
    e.preventDefault();
    if (reviewsData?.reviews === 0) {
      props.toaster({ type: "success", message: "Rating is required" });
      return;
    }

    let data = {
      description: reviewsData?.description,
      rating: reviewsData?.reviews,
    };

    if (reviews === "product") {
      data.product = productId;
    } else {
      data.seller = sellerId;
    }

    console.log("Review Data:", data);
    props.loader(true);
    try {
      const res = await Api("post", "giverate", data, router);
      props.loader(false);
      console.log("Review Submission Response:", res);
      if (res.status) {
        setShowReviews(false);
        setReviewsData({
          description: "",
          reviews: 0,
        });
        setProductId("");
        setSellerId("");
        props.toaster({ type: "success", message: res.data?.message });
      } else {
        props.toaster({ type: "error", message: res?.data?.message });
      }
    } catch (err) {
      props.loader(false);
      console.error(err);
      props.toaster({ type: "error", message: err?.message });
    }
  };

  if (loading) {
    return (
      <div className="grid md:grid-cols-2 grid-cols-1 lg:grid-cols-3 w-full gap-5 md:px-5 px-5 md:pt-10 pt-5 md:pb-10 pb-5">
        {Array(6).fill(null).map((_, i) => (
          <div key={i} className="col-span-1 flex items-center gap-5">
            <Skeleton variant="rectangular" width={100} height={100} />
            <div className="flex flex-col items-end">
              <Skeleton variant="text" width={200} height={20} />
              <Skeleton variant="text" width={200} height={20} />
              <Skeleton variant="text" width={200} height={20} />
              <Skeleton variant="text" width={200} height={20} />
              <Skeleton variant="text" width={200} height={20} />
              <Skeleton variant="text" width={200} height={20} />
            </div>
          </div>
        ))}
      </div>
    );
  }
  const groupedBookings = ordersData.reduce((acc, booking) => {
    if (!acc[booking._id]) {
      acc[booking._id] = {
        ...booking,
        products: []
      };
    }
    acc[booking._id].products.push(booking.productDetail);
    return acc;
  }, {});

  const groupedBookingsArray = Object.values(groupedBookings);
  console.log(groupedBookingsArray)
  return (
    <div className="bg-white w-full">
      <section className="bg-white w-full relative flex flex-col justify-center items-center">
        <div className="max-w-7xl mx-auto w-full md:px-6 px-5 2xl:px-0 md:pt-10 pt-5 md:pb-10 pb-5 h-full 2xl:h-screen">
          {groupedBookingsArray.length > 0 && (
            <div className="my-5 md:mt-6 md:mb-10 flex flex-col gap-3 md:gap-3 justify-center items-center">
              <p className="text-xl md:text-3xl text-custom-purple font-semibold">
                {t("My Order")}
              </p>
              <p className="text-base text-black">
                {t("View and manage all your orders in one place.")}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 mx-0 md:mx-auto md:gap-12 gap-8 max-w-7xl sm:max-w-6xl">
            {groupedBookingsArray.length > 0 ? (
              groupedBookingsArray.map((order, index) => (
                <div
                  key={order?._id}
                  className="bg-white p-4 rounded-md border-2 border-custom-purple h-auto self-start"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col justify-start w-full">
                      <div className="flex flex-row justify-between items-center mb-4">
                        <p className="w-8 h-8 pt-1 text-center bg-custom-purple text-white rounded-full">
                          {index + 1}
                        </p>
                        <p className="flex items-center gap-3 text-[18px] text-black md:text-[24px]">
                          <Invoice order={order} />
                          <FaChevronDown
                            onClick={() => {
                              toggleOrderDetails(order._id)
                              console.log("", order._id)
                            }}
                            className={`text-xl cursor-pointer ${expandedOrderId === order._id ? "transform rotate-180" : ""}`}
                          />
                        </p>
                      </div>
                      <div className="flex justify-between gap-3">
                        <div className="flex justify-start gap-5">
                          <p className="text-black text-xl md:text-[20px">
                            {t("My Order")} {order?.updatedAt ? new Date(order.updatedAt).toLocaleDateString() : "Date not available"}
                          </p>
                        </div>
                        <div>
                          <p className={`text-[16px]  ${order.status === 'Pending' ? 'text-red-500 font-bold' : order.status === 'Completed' ? 'text-green-500 font-bold' : 'text-black'}`}>
                            {order.status === 'Pending' ? 'Order Pending' : order.status === 'Completed' ? 'Order Completed' : order.status}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 grid-cols-1 w-full gap-1 bg-white md:p-1.5 p-2 rounded-[10px]">
                    {
                      expandedOrderId === order._id &&
                      order.products && Array.isArray(order.products) &&
                      order.products.map((product, index) => (
                        <div
                          key={index}
                          className="md:col-span-3 md:rounded p-2 md:border md:border-gray-200 flex gap-3 cursor-pointer relative"
                        >
                          <img
                            className="w-20 h-20 text-black rounded-[10px] object-contain"
                            src={product.image[0]}
                            alt="Product"
                            onClick={() => {
                              router.push(`/myorder/${order?._id}?product_id=${product?._id}`);
                            }}
                          />
                          <div>
                            <p className="text-black text-[12px] md:text-base font-bold">
                              {product.product?.name || "Product Name"}
                            </p>
                            <p className="text-black text-xs font-bold pt-[6px]">
                              {t("Quantity")}: {product.qty || 1}
                            </p>
                            <p className="text-black text-xs max-w-sm sm:w-full font-bold pt-[6px]">
                              {t("Order ID")}: {order.orderId || order._id || "Order ID not available"}
                            </p>
                          </div>
                          <button
                            className="bg-[#0372F6] absolute h-[30px] px-3 py-1.5 rounded-[5px] text-white font-semibold text-sm md:mt-10 md:right-2 top-8 md:top-0 -right-4"
                            onClick={() => {
                              setShowReviews(true);
                              setProductId(product?.product);
                            }}
                          >
                            {t("Reviews")}
                          </button>
                        </div>
                      ))}


                  </div>
                  <div className="flex justify-end items-end mr-2">
                    <p className="text-black font-bold text-[14px] ">
                      {t("Total")} : <span className="text-custom-purple font-semibold">${(order?.total) || "0.00"}</span>
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex justify-center items-center md:mt-5 w-full md:h-[300px] h-[200px] col-span-4">
                <p className="text-center text-black font-semibold text-xl sm:text-3xl">
                  No orders available.
                </p>
              </div>
            )}
          </div>

          {showReviews && (
            <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
              <div className="relative w-[300px] md:w-[360px] h-auto bg-white rounded-[15px] m-auto">
                <div
                  className="absolute top-2 right-2 p-1 rounded-full text-black w-8 h-8 cursor-pointer"
                  onClick={() => {
                    setShowReviews(false);
                  }}
                >
                  <RxCrossCircled className="h-full w-full font-semibold" />
                </div>

                <form className="px-5 py-5" onSubmit={createProductRequest}>
                  <p className="text-black font-bold text-2xl mb-5">Reviews</p>

                  <div className="flex justify-center items-center mb-5 gap-5">
                    <button
                      className={`h-[30px] w-32 rounded-[5px] text-black font-semibold text-sm ${reviews === "product" ? "underline underline-offset-8" : ""}`}
                      onClick={() => {
                        setReviews("product");
                      }}
                    >
                      Product
                    </button>
                    <button
                      className={`h-[30px] w-32 rounded-[5px] text-black font-semibold text-sm ${reviews === "product" ? "" : "underline underline-offset-8"}`}
                      onClick={() => {
                        setReviews("seller");
                      }}
                    >
                      Seller
                    </button>
                  </div>

                  <div className="flex flex-col justify-center items-center border border-custom-newGray rounded-[10px] py-3 mb-5">
                    <Box
                      sx={{
                        width: 200,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Rating
                        name="text-feedback"
                        value={reviewsData?.reviews}
                        onChange={(e, value) => {
                          setReviewsData({ ...reviewsData, reviews: value });
                        }}
                        precision={0.5}
                        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                      />
                    </Box>
                    <p className="text-custom-newGrayColors font-bold text-center text-base mt-2">
                      Rated {Number(reviewsData?.reviews || 0)?.toFixed(1)}/5.0 by users
                    </p>
                  </div>

                  <div className="w-full">
                    <textarea
                      className="bg-white md:w-full w-full px-5 py-2 rounded-[10px] border border-custom-newGray font-normal text-base text-black outline-none md:my-5 my-3"
                      rows={4}
                      placeholder="Description"
                      value={reviewsData.description}
                      onChange={(e) => {
                        setReviewsData({
                          ...reviewsData,
                          description: e.target.value,
                        });
                      }}
                      required
                    />
                  </div>

                  <div className="flex md:justify-start justify-center">
                    <button
                      className="bg-custom-purple w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base"
                      type="submit"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}

export default Orders;