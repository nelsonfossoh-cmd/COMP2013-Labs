import useInventory from "../hooks/useInventory"
import FormComponent from "./FormComponent";
import ItemsContainer from "./ItemsContainer";
import NavBar from "./NavBar";

export default function AdminPage() {
    const { products, clothesArticle, responseMessage, handleOnChange, handleOnSubmit, handleDeleteItem, handleEditItem } = useInventory();
    return 
    <div>
        <NavBar />
        <h1>Inventory Management</h1>
        <div className="MainAppBody">
            <ItemsContainer products={products} mode="admin" handleDeleteItem={handleDeleteItem} handleEditItem={handleEditItem}/>
        </div>
        <FormComponent clothesArticle={clothesArticle} responseMessage={responseMessage} handleOnChange={handleOnChange} handleOnSubmit={handleOnSubmit} />
    </div>
}