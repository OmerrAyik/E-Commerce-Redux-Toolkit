import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { GetDetailProducts } from "../redux/ProductSlice";
import Loading from "../Components/Loading";
import DetailsComponent from "../Components/Detail/DetailsComponent";

const Detail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { productDetail, productDetailStatus } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(GetDetailProducts(id));
  }, [dispatch, id]);

  console.log(productDetail, "ProductDetailPage");

  return (
    <div>
      {productDetailStatus == "LOADING" ? <Loading />
        :<DetailsComponent productDetail={productDetail} />
      }
    </div>
  );
};

export default Detail;
