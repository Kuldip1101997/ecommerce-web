import { useEffect, useMemo, useState } from "react";
import BestSells from "@/components/BestSells";
import GroceryCategories from "@/components/GroceryCatories";
import MainHeader from "@/components/MainHeader";
import ProductCategory from "@/components/ProductCategory";
import ShopFasterMarketplace from "@/components/ShopFasterMarketplace";
import Skeleton from "@mui/material/Skeleton";
import { IoArrowBack } from "react-icons/io5";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useTranslation } from "react-i18next";

export default function Home(props) {
  const router = useRouter();
  const [categoryData, setCategoryData] = useState([]);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [productLoading, setProductLoading] = useState(false);
  const [productsList, setProductsList] = useState([]);
  const [bestSellsData, setBestSellsData] = useState([]);
  const [bestSellarLoading, setBestSellarLoading] = useState(false);
  const [carouselImg, setCarouselImg] = useState([]);
  const { t } = useTranslation();
  const [count, setCount] = useState(0);
  const [columns, setColumns] = useState(4);

  useEffect(() => {
    const updateColumns = () => {
      const containerWidth = Math.min(window.innerWidth, 1400);
      const cols = Math.max(2, Math.floor(containerWidth / 220));
      setColumns(cols);
    };

    const handleResize = () => {
      clearTimeout(window.resizeTimer);
      window.resizeTimer = setTimeout(updateColumns, 220);
    };

    updateColumns();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    getCategory();
    getProduct();
    getBestSells();
    getsetting();
  }, []);

  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 7,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 7,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,

    },
  };

  const responsived = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 5,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const getCategory = async () => {
    props.loader(true);
    setCategoryLoading(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setCategoryData(res.data);
        setCategoryLoading(false);
      },
      (err) => {
        props.loader(false);
        setCategoryLoading(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const getProduct = async () => {
    props.loader(true);
    setProductLoading(true);
    Api("get", "getProduct", "", router).then(
      (res) => {
        props.loader(false);
        setProductLoading(false);
        console.log("res================>", res);
        setProductsList(res.data);
      },
      (err) => {
        props.loader(false);
        setProductLoading(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const getBestSells = async (page = 1, limit = 10) => {
    props.loader(true);
    setBestSellarLoading(true);

    try {
      const url = `getTopSoldProduct?page=${page}&limit=${limit}`;

      const res = await Api("get", url, "", router);
      props.loader(false);
      setBestSellarLoading(false);
      console.log("res================>", res);
      setBestSellsData(res.data);
    } catch (err) {
      props.loader(false);
      setBestSellarLoading(false);
      console.log(err);
      props.toaster({ type: "error", message: err?.message });
    }
  };

  const getsetting = async () => {
    props.loader(true);
    Api("get", "getsetting", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        if (res?.success) {
          if (res?.setting.length > 0) {
            setCarouselImg(res?.setting[0].carousel);
          }
        } else {
          props.loader(false);
          console.log(res?.data?.message);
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

  return (
    <div className="bg-white w-full">
      <section className="w-full">
        <MainHeader {...props} />
      </section>

      <section className="max-w-7xl md:px-5 mx-auto w-full  md:py-10 py-5 px-5">
        <div className="md:flex justify-between items-center w-full">
          <p className="text-custom-darkGray md:text-[32px] text-2xl font-semibold w-full">
            {t("Explore by Categories")}
          </p>
        </div>
        <div className="bg-white w-full md:flex hidden justify-center">
          {!categoryLoading ? (
            <Carousel
              className="h-full w-full gap-5"
              responsive={responsive}
              autoPlay={true}
              infinite={true}
              arrows={false}
            >
              {categoryData.map((item, i) => (
                <ProductCategory key={i}
                  item={item}
                  i={i}
                  url={`/categories/${item?.slug}`}
                />
              ))}
            </Carousel>
          ) : (
            <div className="w-full flex justify-center">
              <div
                className="grid gap-4 md:mt-10 mt-5"
                style={{
                  display: "grid",
                  gridAutoFlow: "column",
                  gridTemplateColumns: `repeat(${columns}, 1fr)`,
                  maxWidth: "1400px",
                  width: "100%",
                }}
              >
                {Array.from({ length: columns }).map((_, i) => (
                  <Skeleton
                    key={i}
                    animation="wave"
                    variant="rectangular"
                    height={204}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="bg-white w-full overflow-x-auto flex md:hidden">
          {!categoryLoading ? (
            <Carousel
              className="h-full w-full gap-5"
              responsive={responsive}
              autoPlaySpeed={3000}
              arrows={false}
              transitionDuration={500}
              slidesToScroll={1}
            >
              {categoryData.map((item, i) => (
                <div key={i} style={{ width: '320px' }}>
                  <ProductCategory
                    item={item}
                    url={`/categories/${item?.slug}`}
                    className="flex-shrink-0"
                  />
                </div>
              ))}
            </Carousel>
          ) : (
            <div className="w-full flex justify-center">
              <div
                className="grid gap-4 md:mt-10 mt-5"
                style={{
                  display: "grid",
                  gridAutoFlow: "column",
                  gridTemplateColumns: `repeat(${columns}, 1fr)`,
                  maxWidth: "1400px",
                  width: "100%",
                }}
              >
                {Array.from({ length: columns }).map((_, i) => (
                  <Skeleton
                    key={i}
                    animation="wave"
                    variant="rectangular"
                    height={204}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto w-full md:px-5 md:py-10 py-5 px-5">
        <div className="flex w-full justify-between items-center gap-5 px-1">
          <p className="text-black md:text-[32px] text-2xl font-semibold">
            {t("Featured Products")}
          </p>

          <p
            className="text-custom-purple text-sm font-bold cursor-pointer"
            onClick={() => {
              router.push(`/categories/all`);
            }}
          >
            {t("View All")}
          </p>
        </div>

        <div className="bg-white w-full md:pt-10 pt-5 md:flex hidden pr-3">
          {!productLoading ? (
            <Carousel
              className="h-full w-full gap-5 "
              sx={{ gap: 5 }}
              responsive={responsived}
              autoPlay={true}
              infinite={true}
              arrows={false}
            >
              {productsList.map((item, i) => (
                <GroceryCategories key={i}
                  item={item}
                  i={i}
                  url={`/product-details/${item?.slug}`}
                  toaster={props.toaster}
                />
              ))}
            </Carousel>
          ) : (
            <div className="w-full flex justify-center">
              <div
                className="grid gap-4 md:mt-10 mt-5"
                style={{
                  display: "grid",
                  gridAutoFlow: "column",
                  gridTemplateColumns: `repeat(${columns}, 1fr)`,
                  maxWidth: "1400px",
                  width: "100%",
                }}
              >
                {Array.from({ length: columns }).map((_, i) => (
                  <div key={i}>
                    <Skeleton
                      animation="wave"
                      variant="rectangular"
                      height={204}
                    />
                    <Skeleton
                      animation="wave"
                      variant="text"
                      height={20}
                    />
                    <Skeleton
                      animation="wave"
                      variant="text"
                      height={20}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="bg-white overflow-x-auto w-full md:pt-10 pt-5 flex md:hidden pr-3">
          {!productLoading ? (
            <Carousel
              // className="h-full w-full gap-5"
              responsive={responsived}
              containerClass="w-full"
              arrows={false}
              partialVisible={false}

            >
              {productsList.map((item, i) => (
                <div className="" key={i}>
                  <GroceryCategories
                    item={item}
                    i={i}
                    url={`/product-details/${item?.slug}`}
                    toaster={props.toaster}
                  />
                </div>
              ))}
            </Carousel>
          ) : (
            <div className="w-full flex justify-center">
              <div
                className="grid gap-4 md:mt-10 mt-5"
                style={{
                  display: "grid",
                  gridAutoFlow: "column",
                  gridTemplateColumns: `repeat(${columns}, 1fr)`,
                  maxWidth: "1400px",
                  width: "100%",
                }}
              >
                {Array.from({ length: columns }).map((_, i) => (
                  <div key={i}>
                    <Skeleton
                      animation="wave"
                      variant="rectangular"
                      height={204}
                    />
                    <Skeleton
                      animation="wave"
                      variant="text"
                      height={20}
                    />
                    <Skeleton
                      animation="wave"
                      variant="text"
                      height={20}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </section>

      <section className="w-full bg-white ">
        <div className="max-w-7xl md:px-5 mx-auto w-full md:py-10 py-5 px-5">
          <div className="grid md:grid-cols-2 grid-cols-1 w-full gap-5">
            {carouselImg.map((d, i) => (
              <div
                className="flex flex-col justify-center items-center h-full"
                key={i}
              >
                <img
                  className={`w-full object-contain`}
                  src={d}
                  onClick={() => {
                    router.push(`/categories/all`);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl md:px-5 mx-auto w-full">
        <div className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
          <div className="md:flex justify-between items-center w-full">

            <div className="flex w-full justify-between items-center gap-5 px-1">
              <p className="text-black md:text-[32px] text-2xl font-semibold">
                {t("Daily Best Sells")}
              </p>

              <p
                className="text-custom-purple text-sm font-bold cursor-pointer"
                onClick={() => {
                  router.push(`/categories/all?category=all&sort_by=is_top`);
                }}
              >
                {t("View All")}
              </p>
            </div>
          </div>

          {!bestSellarLoading ? (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 grid-cols-1 w-full gap-5 md:pt-10 pt-5">
              {bestSellsData.slice(0, 10).map((item, i) => (
                <GroceryCategories key={i}
                  item={item}
                  i={i}
                  url={`/product-details/${item?.slug}`}
                  toaster={props.toaster}
                />
              ))}
            </div>
          ) : (
            <div className="w-full flex justify-center">
              <div
                className="grid gap-4 md:mt-10 mt-5"
                style={{
                  display: "grid",
                  gridAutoFlow: "column",
                  gridTemplateColumns: `repeat(${columns}, 1fr)`,
                  maxWidth: "1400px",
                  width: "100%",
                }}
              >
                {Array.from({ length: columns }).map((_, i) => (
                  <div key={i}>
                    <Skeleton
                      animation="wave"
                      variant="rectangular"
                      height={204}
                    />
                    <Skeleton
                      animation="wave"
                      variant="text"
                      height={20}
                    />
                    <Skeleton
                      animation="wave"
                      variant="text"
                      height={20}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
