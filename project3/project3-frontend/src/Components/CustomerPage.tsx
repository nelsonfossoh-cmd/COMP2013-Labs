import useCart from "../hooks/useCart";
import useProduct from "../hooks/useProducts";
import CheckoutContainer from "./CheckoutContainer";
import ItemsContainer from "./ItemsContainer";
import NavBar from "./NavBar";

export default function CustomerPage() {
    const { products } = useProduct();
    const { itemsQuantity, checkoutItems, checkoutTotal, handleAdjustQuantityCounter, handleAddToCheckout, handleRemoveFromCheckout, handleEmptyCheckout } = useCart(products);

    return (
        <div>
        <NavBar />
        <h1>Welcome to Thrift Happens</h1>
        <div className="MainAppBody">
            <ItemsContainer products={products} mode="customer" itemsQuantity={itemsQuantity} handleAddToCheckout={handleAddToCheckout} handleAdjustQuantityCounter={handleAdjustQuantityCounter} />
            <CheckoutContainer checkoutItems={checkoutItems} checkoutTotal={checkoutTotal} handleRemoveFromCheckout={handleRemoveFromCheckout} handleEmptyCheckout= {handleEmptyCheckout} />
        </div>
        </div>
    );
}