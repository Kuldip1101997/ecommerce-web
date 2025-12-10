import React, { useEffect, useState } from "react";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { MdNavigateNext } from "react-icons/md";
import Stack from "@mui/material/Stack";
import Pagination from "@mui/material/Pagination";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import FormControl from "@mui/material/FormControl";
import { FaCircleChevronDown } from "react-icons/fa6";
import { FaCircleChevronUp } from "react-icons/fa6";
import GroceryCategories from "@/components/GroceryCatories";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@mui/material";
import { IoFilterSharp } from "react-icons/io5";
import Drawer from '@mui/material/Drawer';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const sortByData = [
  {
    name: "Featured",
    value: "featured",
  },
  {
    name: "Best selling",
    value: "is_top",
  },
  {
    name: "Alphabetically, A-Z",
    value: "a_z",
  },
  {
    name: "Alphabetically, Z-A",
    value: "z_a",
  },
  {
    name: "Price, low to high",
    value: "low",
  },
  {
    name: "Price, high to low",
    value: "high",
  },
  {
    name: "Date, old to new",
    value: "old",
  },
  {
    name: "Date, new to old",
    value: "new",
  },
];

function Categories(props) {
  const router = useRouter();
  console.log(router);
  const { t } = useTranslation();
  const [productList, SetProductList] = useState([]);
  const [category, setCategory] = useState({});
  const [categoryList, SetCategoryList] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState("");
  const [selectedSortBy, setSelectedSortBy] = useState("");
  const [openData, setOpenData] = useState(true);
  const [openCategory, setOpenCategory] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [columns, setColumns] = useState(4);
  const [open, setOpen] = useState(false);

  const [paginationData, setPaginationData] = useState({
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    itemsPerPage: 12
  });

  useEffect(() => {
    const updateColumns = () => {
      const containerWidth = Math.min(window.innerWidth, 1000);
      const cols = Math.max(2, Math.floor(containerWidth / 220));
      setColumns(cols);
    };

    const handleResize = () => {
      clearTimeout(window.resizeTimer);
      window.resizeTimer = setTimeout(updateColumns, 200);
    };

    updateColumns();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    // if (category?._id) {
    getproductByCategory(router?.query?.cat_id);
    setSelectedCategories(router?.query?.cat_id);
    // }
  }, [router]);

  useEffect(() => {
    getCategory();
  }, []);

  useEffect(() => {
    if (selectedCategories) {
      getproductByCategory(selectedCategories);
    }
  }, [selectedSortBy]);


  const getCategory = async (cat) => {
    props.loader(true);
    // setCategoryLoading(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        // setCategoryLoading(false);
        console.log("res================>", res);
        res.data.push({
          name: "All",
          slug: "all",
        });
        SetCategoryList(res.data);
      },
      (err) => {
        props.loader(false);
        // setCategoryLoading(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > paginationData.totalPages) return;
    getproductByCategory(selectedCategories, newPage, paginationData.itemsPerPage);
  };

  const getproductByCategory = async (cat, page = 1, limit = 12) => {
    props.loader(true);
    setCategoryLoading(true);
    let url = `getProductBycategoryId?page=${page}&limit=${limit}`;

    if (cat) {
      url += `&category=${cat}`;
    }

    if (selectedSortBy) {
      url += `&sort_by=${selectedSortBy}`;
    }

    Api("get", url, "", router).then((res) => {
      props.loader(false);
      setCategoryLoading(false);
      console.log("res================>", res);
      SetProductList(res.data);
      setPaginationData(res.pagination);
    }, (err) => {
      props.loader(false);
      setCategoryLoading(false);
      console.log(err);
      props.toaster({ type: "error", message: err?.message });
    });
  };

  const PaginationControls = () => {
    const [paginationData, setPaginationData] = useState({
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
      itemsPerPage: 12
    });

    const { currentPage, totalPages } = paginationData;

    const getPageNumbers = () => {
      const pageNumbers = [];
      const maxPageButtons = 5;

      let startPage = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));
      let endPage = Math.min(totalPages, startPage + maxPageButtons - 1);

      // Adjust startPage if we're near the end
      if (endPage - startPage + 1 < maxPageButtons) {
        startPage = Math.max(1, endPage - maxPageButtons + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
      }

      return pageNumbers;
    };

    if (totalPages <= 1) return null;

    return (
      <div className="flex justify-center my-8">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded-md ${currentPage === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-custom-purple text-white hover:bg-purple-700'}`}
          >
            <FaChevronLeft />
          </button>


          {getPageNumbers().map(pageNum => (
            <button
              key={pageNum}
              onClick={() => handlePageChange(pageNum)}
              className={`px-3 py-1 rounded-md ${pageNum === currentPage ? 'bg-custom-purple text-white' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {pageNum}
            </button>
          ))}


          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded-md ${currentPage === totalPages ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-custom-purple text-white hover:bg-purple-700'}`}
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white w-full mt-2">
      <section className="bg-white w-full relative flex flex-col justify-center items-center">
        <div className="max-w-7xl mx-auto w-full md:px-5 px-5 md:pb-10 pb-5">
          <div className="grid md:grid-cols-4 grid-cols-1 w-full md:gap-5">

            <div className="bg-custom-purple md:flex hidden w-full px-5 py-5">
              <div className="flex-col">
                <div className="border-b border-white">
                  <div className="flex justify-between items-center w-full  pb-5">
                    <p className="text-white font-semibold text-lg">
                      {t("Sort By")}
                    </p>
                    {!openData && (
                      <FaCircleChevronDown
                        className="text-lg cursor-pointer text-white"
                        onClick={() => {
                          setOpenData(true);
                        }}
                      />
                    )}
                    {openData && (
                      <FaCircleChevronUp
                        className="text-lg cursor-pointer text-white"
                        onClick={() => setOpenData(false)}
                      />
                    )}
                  </div>
                  {openData && (
                    <FormControl className="">
                      <FormGroup className="flex flex-col">
                        {sortByData.map((item, i) => (
                          <FormControlLabel
                            className="text-white"
                            key={i}
                            control={
                              <Checkbox
                                className="text-white"
                                onChange={() => {
                                  if (selectedSortBy === item?.value) {
                                    setSelectedSortBy("");
                                  } else {
                                    setSelectedSortBy(item?.value);
                                  }
                                }}
                                checked={item?.value === selectedSortBy}
                              />
                            }
                            label={t(`${item?.name}`)}
                          />
                        ))}
                      </FormGroup>
                    </FormControl>
                  )}
                </div>

                <div className="pt-5">
                  <div className="flex justify-between items-center w-full  pb-5">
                    <p className="text-white font-semibold text-lg">
                      {t("Categories")}
                    </p>
                    {!openCategory && (
                      <FaCircleChevronDown
                        className="text-lg cursor-pointer text-white"
                        onClick={() => {
                          setOpenCategory(true);
                        }}
                      />
                    )}
                    {openCategory && (
                      <FaCircleChevronUp
                        className="text-lg cursor-pointer text-white"
                        onClick={() => setOpenCategory(false)}
                      />
                    )}
                  </div>

                  {openCategory && (
                    <FormGroup>
                      {categoryList.map((item, i) => (
                        <FormControlLabel
                          className="text-white"
                          key={i}
                          control={
                            <Checkbox
                              className="text-white"
                              onChange={() => {
                                router.replace(`/categories/${item.slug}`);
                                setSelectedCategories(item?.slug);
                              }}
                              checked={item.slug === selectedCategories}
                            />
                          }
                          label={t(`${item?.name}`)}
                        />
                      ))}
                    </FormGroup>
                  )}
                </div>
              </div>
            </div>

            <div className="md:hidden col-span-1 flex pt-2">
              <button className="flex-row py-1 flex justify-between gap-48 mx-2">
                <p className="text-black text-[20px]">
                  Categories
                </p>
                <IoFilterSharp className="text-black text-3xl" onClick={() => setOpen(true)} />
              </button>
            </div>

              <Drawer anchor='right' open={open} onClose={() => setOpen(false)}>
                <div className='bg-custom-purple w-[250px] h-full px-5 py-5 md:hidden block md:col-span-1'>
                  <div className='border-b border-custom-gray'>
                    <div className='flex justify-between items-center w-full  pb-5'>
                      <p className='text-white font-semibold text-lg'>Sort By</p>
                      {!openData && <FaCircleChevronDown className='text-lg text-white'
                        onClick={() => { setOpenData(true); }} />}
                      {openData && < FaCircleChevronUp className='text-lg text-white'
                        onClick={() => setOpenData(false)} />}
                    </div>
                    {openData && <FormControl className=''>
                      <FormGroup className='flex flex-col' >
                        {sortByData.map((item, i) => (<FormControlLabel className='text-white' key={i}
                          control={
                            <Checkbox className="text-white" onChange={() => {
                              if (selectedSortBy === item?.value) {
                                setSelectedSortBy('')
                              } else {
                                setOpen(false)
                                setSelectedSortBy(item?.value)
                              }
                            }}
                              checked={item?.value === selectedSortBy}
                            />}
                          label={item?.name} />))}
                      </FormGroup>
                    </FormControl>}
                  </div>

                  <div className='pt-5'>
                    <div className='flex justify-between items-center w-full  pb-5'>
                      <p className='text-white font-semibold text-lg'>Categories</p>
                      {!openCategory && <FaCircleChevronDown className='text-lg text-white cursor-pointer' onClick={() => { setOpenCategory(true); }} />}
                      {openCategory && < FaCircleChevronUp className='text-lg text-white cursor-pointer' onClick={() => setOpenCategory(false)} />}
                    </div>

                    {openCategory && <FormGroup>
                      {
                        categoryList.map((item, i) => (
                          <FormControlLabel className='text-white'
                            key={i} control={
                              <Checkbox className="text-white"
                                onChange={() => {
                                  router.replace(`/categories/${item.slug}`)
                                  setSelectedCategories(item?.slug)
                                }}
                                checked={item.slug === selectedCategories}
                              />} label={item?.name} />
                        ))}
                    </FormGroup>}
                  </div>
                </div>
              </Drawer>


              <div className="md:col-span-3 col-span-1  md:mt-8 mt-16">
                {(!categoryLoading) ? (
                  <>
                    <div className="grid md:grid-cols-4 grid-cols-1 md:gap-2 gap-5">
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
                    {productList?.length === 0 && (
                      <div className="flex justify-center items-center md:h-[450px]">
                        <p className="text-2xl text-black font-normal text-center">
                          {t("No products available in this category.")}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full flex justify-center">
                    <div
                      className="grid gap-3"
                      style={{
                        display: "grid",
                        gridAutoFlow: "column",
                        gridTemplateColumns: `repeat(${columns}, 1fr)`,
                        maxWidth: "1400px",
                        width: "100%",
                      }}
                    >
                      {Array.from({ length: columns }).map((_, i) => (
                        <div key={i} className="w-full">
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
           




            <div className="col-span-5 w-full flex justify-center mt-8 mb-8">
              {productList?.length > 0 && paginationData?.totalPages > 1 && (
                <div className="flex items-center space-x-2">
                  {/* Previous button */}
                  <button
                    onClick={() => handlePageChange(paginationData.currentPage - 1)}
                    disabled={paginationData.currentPage === 1}
                    className={`px-3.5 py-3 rounded-md ${paginationData.currentPage === 1 ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-custom-purple text-white '}`}
                  >
                    <FaChevronLeft />
                  </button>


                  {Array.from({ length: Math.min(5, paginationData.totalPages) }).map((_, idx) => {

                    let pageNum;
                    if (paginationData.totalPages <= 5) {
                      pageNum = idx + 1;
                    } else if (paginationData.currentPage <= 3) {
                      pageNum = idx + 1;
                    } else if (paginationData.currentPage >= paginationData.totalPages - 2) {
                      pageNum = paginationData.totalPages - 4 + idx;
                    } else {
                      pageNum = paginationData.currentPage - 2 + idx;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 flex items-center justify-center rounded-md ${pageNum === paginationData.currentPage ? 'bg-custom-purple text-white' : 'text-black bg-gray-200'}`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  {/* Next button */}
                  <button
                    onClick={() => handlePageChange(paginationData.currentPage + 1)}
                    disabled={paginationData.currentPage === paginationData.totalPages}
                    className={`px-3.5 py-3 rounded-md ${paginationData.currentPage === paginationData?.totalPages ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-custom-purple text-white'}`}
                  >
                    <FaChevronRight />
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* <div className='pt-5 flex justify-end items-end'>
                        <Stack spacing={2}>
                            <Pagination count={10} shape="rounded" size="small" />
                        </Stack>
                    </div> */}
        </div>
      </section>
    </div>
  );
}

export default Categories;
