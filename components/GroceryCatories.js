import React, { useContext, useEffect } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useRouter } from "next/router";
import { cartContext, openCartContext } from "@/pages/_app";
import { useTranslation } from "react-i18next";
import { IoAddSharp, IoRemoveSharp } from "react-icons/io5";
function GroceryCategories({ item, i, url, toaster }) {
  const { t } = useTranslation();
  // console.log(item)
  const router = useRouter();
  const [cartData, setCartData] = useContext(cartContext);
  const [openCart, setOpenCart] = useContext(openCartContext);
  const [isInCart, setIsInCart] = React.useState(false);
  const [availableQty, setAvailableQty] = React.useState(0);

  useEffect(() => {
    if (cartData.length > 0) {
      const cartItem = cartData.find((f) => f._id === item?._id);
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
  }, [cartData, item]);

  return (
    <div
      key={i}
      className="flex border border-featuredProducts-borderColor bg-white flex-col md:pb-5 cursor-pointer text-center text-xs flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500 p-3 justify-center md:mx-0 mx-2 px-3 md:w-full w-[310px] md:h-full h-[410px] "
    >
      <div
        onClick={() => {
          if (!url) {
            console.error("🚨 URL is undefined:", url);
            return;
          }
          router?.push(url);
        }}
      >
        <div className="flex justify-center items-center">
          <img className="md:h-[144px] h-[254px]" src={item?.varients[0]?.image[0]} />
        </div>
        <div className="flex flex-col justify-start items-start pt-5">
          <p className="text-custom-gray font-normal text-xs">
            {item?.categoryName}
          </p>
          <p className="text-custom-darkGray hidden md:block text-base font-semibold pt-2">
            {item?.name?.length > 20
              ? item?.name?.slice(0, 20) + "..."
              : item?.name}
          </p>
          <p className="text-custom-darkGray block md:hidden text-base font-semibold pt-2">
            {item?.name}
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center pt-5">
        <p className="text-custom-purple text-lg	font-semibold">
          ${item?.price_slot[0]?.our_price}  {" "}
          <del className="font-medium text-sm text-custom-gray">
            ${item?.price_slot[0]?.other_price}
          </del>
        </p>
        {!isInCart ? (
          <button
            className="bg-[#01B3E120] py-[8px] w-[90px] rounded-[2px] font-medium text-sm text-custom-red flex justify-center items-center"
            onClick={() => {
              setCartData((prevCartData) => {
                const existingItem = prevCartData.find(
                  (f) => f._id === item?._id
                );

                if (!existingItem) {
                  const newItem = {
                    ...item,
                    selectedColor: item?.varients[0] || {},
                    selectedImage: item?.varients[0]?.image[0] || "",
                    qty: 1,
                    total: item?.price_slot[0]?.our_price,
                  };

                  const updatedCart = [...prevCartData, newItem];
                  localStorage.setItem(
                    "addCartDetail",
                    JSON.stringify(updatedCart)
                  );

                  return updatedCart;
                }

                return prevCartData;
              });

              toaster({ type: "success", message: t("Item added to cart") });
            }}
          >
            <FiShoppingCart className="w-[14px] h-[14px] text-custom-red mr-2" />
            {t("Add")}
          </button>
        ) : (
          <div className="bg-custom-offWhite w-[90px] h-[32px] rounded-[8px] flex gap-2 items-center">
            <div
              className="h-[32px] w-[32px] bg-custom-purple rounded-[8px] rounded-r-none flex gap-2 px-1 justify-center items-center cursor-pointer"
              onClick={() => {
                if (availableQty > 1) {
                  const updatedCart = cartData.map((cartItem) =>
                    cartItem._id === item._id
                      ? {
                        ...cartItem,
                        qty: cartItem.qty - 1,
                        total: (
                          (cartItem?.price_slot[0]?.our_price || 0) *
                          (cartItem.qty - 1)
                        ).toFixed(2),
                      }
                      : cartItem
                  );

                  setCartData(updatedCart);
                  localStorage.setItem(
                    "addCartDetail",
                    JSON.stringify(updatedCart)
                  );
                } else {
                  // Optionally, you can show a message to the user that the quantity cannot go below 1
                  toaster({ type: "warning", message: t("Quantity cannot be less than 1") });
                }
              }}
            >
              <IoRemoveSharp className="h-[15px] w-[15px] text-white" />
            </div>

            <p className="text-black md:text-lg text-base font-medium text-center mx-1">
              {availableQty}
            </p>

            <div
              className="h-[32px] w-[32px] bg-custom-purple rounded-[8px] rounded-l-none flex gap-2 px-1 justify-center items-center cursor-pointer"
              onClick={() => {
                const updatedCart = cartData.map((cartItem) =>
                  cartItem._id === item._id
                    ? {
                      ...cartItem,
                      qty: cartItem.qty + 1,
                      total: (
                        (cartItem?.price_slot[0]?.our_price || 0) *
                        (cartItem.qty + 1)
                      ).toFixed(2),
                    }
                    : cartItem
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
        )}
      </div>
    </div>
  );
}

export default GroceryCategories;
