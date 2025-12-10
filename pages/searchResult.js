import { Api } from '@/services/service';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react'
import GroceryCategories from '@/components/GroceryCatories';
import { useTranslation } from 'react-i18next';

function searchResult(props) {
  const router = useRouter();
  const { t } = useTranslation();
  const [searchData, setSearchData] = useState([]);
  const { query } = router.query;
  console.log("query ::", query);

  useEffect(() => {
    if (query) {
      fetchSearchData(query)
    }
  }, [query])

  const fetchSearchData = (searchQuery) => {
    props.loader(true);
    Api("get", `productsearch?key=${searchQuery}`, "", router).then(
      (res) => {
        console.log("res============>", res);
        props.loader(false);
        setSearchData(res?.data)
      },
      (error) => {
        props.loader(false)
        console.log(error);
      }
    )
  }

  return (
    <div className="mx-auto mt-8 mb-8 min-h-screen max-w-7xl">
      <h2 className="text-xl font-bold mb-4 text-black">Search Result</h2>
      {searchData.length > 0 ? (
        <div className="grid md:grid-cols-5 grid-cols-1 gap-3">
          {searchData.map((data, i) => (
            <div key={i} className="h-[310px] flex flex-col justify-between">
              <GroceryCategories
                i={i}
                item={data}
                url={`product-details/${data?.slug}`}
                toaster={props.toaster}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="col-span-full flex items-center justify-center min-h-[180px] md:min-h-[300px]">
          <p className="text-lg md:text-3xl text-black font-semibold text-center">
            {t("No product available")}
          </p>
        </div>
      )}
    </div>
  )
}

export default searchResult