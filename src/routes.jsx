import CategoriesPage from "./pages/CategoriesPage";
import ProductsPage from "./pages/ProductsPage";
import CustomersPage from "./pages/CustomersPage";
import SuppliersPage from "./pages/SuppliersPage";
import SalesPage from "./pages/SalesPage";
import SalesItemsPage from "./pages/SalesItemsPage";
import UsersPages from "./pages/UsersPages";
import StockMovementPage from "./pages/StockMovementPage";
import Layout from "./Components/layout/Layout";
import HomePage from "./pages/HomePage";
import SettingsHome from "./pages/SettingsHomePage";



export const appRoutes = [
    {path:"/settings", element:(
    <Layout>
        <SettingsHome/>
    </Layout>)},
    {path:"/settings", element:(
    <Layout>
        <HomePage/>
    </Layout>)},
    {path:"/categories", element:(
    <Layout> 
        <CategoriesPage/> 
    </Layout>)},
    {path:"/products", element:(
        <Layout>
            <ProductsPage/>
        </Layout>
    )},
    {path:"/customers", element:(
        <Layout>
            <CustomersPage/>
        </Layout>
    )},
    {path:"/suppliers", element:(
        <Layout>
            <SuppliersPage/>
        </Layout>
    )},
    {path:"/sales", element:(
        <Layout>
            <SalesPage/>
        </Layout>
    )},
    {path:"/sales-items", element:(
        <Layout>
            <SalesItemsPage/>
        </Layout>
    )},
    {path:"/users", element:(
        <Layout>
            <UsersPages/>
        </Layout>
    )},
    {path:"/stock-movement", element:(
        <Layout>
            <StockMovementPage/>
        </Layout>
    )}
]