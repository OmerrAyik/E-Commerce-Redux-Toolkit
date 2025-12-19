import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetCategoryProducts, GetProducts } from "../../redux/ProductSlice";
import ProductInfoArea from "./ProductInfoArea";
import Loading from "../Loading";
import ReactPaginate from "react-paginate";

const Products = ({ category ,sort}) => {
  const dispatch = useDispatch();
  const { products, productStatus } = useSelector((state) => state.products);
  const [itemOffset, setItemOffset] = useState(0);

  console.log(products);

  useEffect(() => {
    if (category) {
      dispatch(GetCategoryProducts(category));
    } else {
      dispatch(GetProducts());
    }
  }, [dispatch, category]);
  const itemsPerPage = 9;

  const endOffset = itemOffset + itemsPerPage;
  console.log(`Loading items from ${itemOffset} to ${endOffset}`);
  const currentItems = products.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(products.length / itemsPerPage);

  // Invoke when user click to request another page.
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % products.length;
    console.log(
      `User requested page number ${event.selected}, which is offset ${newOffset}`
    );
    setItemOffset(newOffset);
  };

  return (
    <div className="flex justify-center items-center  flex-wrap h-auto">
      {productStatus == "LOADING" ? (
        <Loading />
      ) : (
        <>
          <div  className="flex flex-wrap gap-20 mt-10">
            {currentItems?.sort((a,b)=>sort ==="inc"? a.price-b.price: sort==="dec"? b.price-a.price :"")?.map((product, id) => (
              <div  key={id}>
                <ProductInfoArea product={product} />
              </div>
            ))}
          </div>
          <ReactPaginate
            className="paginate"
            breakLabel="..."
            nextLabel=">"
            onPageChange={handlePageClick}
            pageRangeDisplayed={5}
            pageCount={pageCount}
            previousLabel="<"
            renderOnZeroPageCount={null}
          />
        </>
      )}
    </div>
  );
};

export default Products;
