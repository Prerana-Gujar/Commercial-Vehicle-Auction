


import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import ProductCard from "./ProductCard";
import ProductCarousel from "./ProductCarousel";
import ProductOffers from "../ProductOfferComponent/ProductOffers";

const Product = () => {
  const { productId, categoryId } = useParams();
  const navigate = useNavigate();

  const customer_jwtToken = sessionStorage.getItem("customer-jwtToken");
  const user = JSON.parse(sessionStorage.getItem("active-customer"));

  const [amount, setAmount] = useState("");
  const [products, setProducts] = useState([]);
  const [fetchedCustomer, setFetchedCustomer] = useState({});

  const [product, setProduct] = useState({
    seller: {
      firstName: "",
      emailId: "",
    },
  });

  /* ---------------- API CALLS ---------------- */

  const retrieveProduct = async () => {
    const response = await axios.get(
      `http://localhost:8080/api/product/fetch?productId=${productId}`
    );
    return response.data;
  };

  const retrieveCustomer = async (customerId) => {
    const response = await axios.get(
      `http://localhost:8080/api/user/fetch/user-id?userId=${customerId}`
    );
    return response.data;
  };

  const retrieveProductsByCategory = async () => {
    const response = await axios.get(
      `http://localhost:8080/api/product/fetch/category-wise?categoryId=${categoryId}`
    );
    return response.data;
  };



  useEffect(() => {
    const loadData = async () => {
      if (user) {
        const customerRes = await retrieveCustomer(user.id);
        setFetchedCustomer(customerRes.users[0]);
      }

      const productRes = await retrieveProduct();
      setProduct(productRes.products[0]);

      const relatedRes = await retrieveProductsByCategory();
      setProducts(relatedRes.products);
    };

    loadData();
  }, [productId]);



  const saveProductOffer = (amount) => {
    fetch("http://localhost:8080/api/product/offer/add", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: "Bearer " + customer_jwtToken,
      },
      body: JSON.stringify({
        amount: amount,
        userId: user.id,
        productId: productId,
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          toast.success(res.responseMessage, { autoClose: 1000 });
          setTimeout(() => navigate("/customer/bid/all"), 1500);
        } else {
          toast.error(res.responseMessage, { autoClose: 1500 });
        }
      });
  };

  const addProductOffer = (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login as Customer to bid!");
    } else if (product.seller.id === user.id) {
      toast.error("You cannot bid on your own vehicle!");
    } else if (amount > fetchedCustomer.walletAmount) {
      toast.error("Insufficient wallet balance!");
    } else {
      saveProductOffer(amount);
      setAmount("");
    }
  };

  const sellerProductPage = () => {
    navigate(`/product/seller/${product.seller.id}/${product.seller.firstName}`, {
      state: product.seller,
    });
  };

  const formatDateFromEpoch = (epoch) => {
    return new Date(Number(epoch)).toLocaleString();
  };

 

  return (
    <div className="container-fluid">
      <div className="row">
        {/* LEFT IMAGE */}
        <div className="col-sm-3 mt-2">
          <div className="card shadow-lg">
            <ProductCarousel
              item={{
                image1: product.image1,
                image2: product.image2,
                image3: product.image3,
              }}
            />
          </div>
        </div>

      
        <div className="col-sm-6 mt-2">
          <div className="card shadow-lg">
            <div className="card-header bg-color custom-bg-text">
  <h3 className="card-title">
    {product.brand} {product.model} ({product.vehicleNumber})
  </h3>
</div>

    
            <div className="card-body text-color">
              <h3 className="mb-4">Vehicle Details :</h3>

              <div className="row">
                <div className="col-md-6"><h5><b>Vehicle No:</b> {product.vehicleNumber}</h5></div>
                <div className="col-md-6"><h5><b>RC No:</b> {product.rcNumber}</h5></div>
                <div className="col-md-6"><h5><b>Brand:</b> {product.brand}</h5></div>
                <div className="col-md-6"><h5><b>Model:</b> {product.model}</h5></div>
                <div className="col-md-6"><h5><b>Engine No:</b> {product.engineNumber}</h5></div>
                <div className="col-md-6"><h5><b>Chassis No:</b> {product.chassisNumber}</h5></div>
                <div className="col-md-6"><h5><b>Load Capacity:</b> {product.loadCapacity} Tons</h5></div>
                <div className="col-md-6"><h5><b>KM Driven:</b> {product.kilometersDriven} km</h5></div>
                <div className="col-md-6"><h5><b>Ownership:</b> {product.ownershipType}</h5></div>
              </div>

              <hr />

              <h4>Product Expiry : {formatDateFromEpoch(product.endDate)}</h4>
              <h4>Status : {product.status}</h4>

              <hr />

              <h4>
                <b onClick={sellerProductPage}>
                  Seller : {product.seller.firstName}
                </b>{" "}
                | Contact : {product.seller.emailId}
              </h4>
            </div>

         
            <div className="card-footer text-center">
              <h4>Base Auction Price : ₹{product.price}</h4>

              <form className="row justify-content-center mt-3" onSubmit={addProductOffer}>
                <div className="col-auto">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Enter Bid Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="col-auto">
                  <button className="btn bg-color custom-bg-text">BID</button>
                </div>
              </form>
              <ToastContainer />
            </div>
          </div>
        </div>

      
        <div className="col-sm-3 mt-2">
          <ProductOffers />
        </div>
      </div>

     
      <div className="row mt-3">
        <h2>Related Vehicles:</h2>
        <div className="row row-cols-1 row-cols-md-4 g-4">
          {products.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;
