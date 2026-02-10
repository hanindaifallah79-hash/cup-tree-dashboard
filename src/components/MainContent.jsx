import ProductsPage from "./ProductsPage";
import OrdersPage from "./OrdersPage";
import UserPage from "./UserPage";
import InspirationApi from "./InspirationApi";
import ProgressBar from "./ProgressBar";
function MainContent({activePage}){
    
    if(activePage ==="products"){
        return (
            <main className="main">
                <ProductsPage />
                </main>
        )}
         if(activePage ==="orders"){
        return (
            <main className="main">
                <OrdersPage />
                </main>
        )}
             if(activePage ==="users"){
        return (
            <main className="main">
                <UserPage />
                </main>
        )}
        
            if(activePage ==="inspirationAPI"){
        return (
            <main className="main">
                <InspirationApi />
                </main>
        )}
      
  return (
<div className="main-content">
    <h2> Welcome Hanin</h2>
    <ProgressBar />
</div>
  );
}
export default MainContent;