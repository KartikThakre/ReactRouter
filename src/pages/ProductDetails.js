import { useParams } from "react-router-dom";


function ProductDetailsPage () {
//? useParams hooks use for the adding or specifying the dynamic routes
    const params = useParams();

    return (
        <>
        <h2>Product Details Page!!!</h2>
        <p>{params.productId}</p>
        </>
    )
}
export default ProductDetailsPage;