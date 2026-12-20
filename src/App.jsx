  import React from 'react'
  import { BrowserRouter, Route, Routes } from 'react-router-dom'
  import Dashbord from './pages/dashbord'
  import Product from './pages/products/product'
  import ProductCreate from './pages/products/productCreate'
  import Catagroies from './pages/catagroies/catagroies'
  import Inventory from './pages/inventory/inventory'
  import Adjustments from './pages/inventory/adjustments'
  import Low_stuck from './pages/inventory/low_stuck'
  import Movments from './pages/inventory/movments'
  import Rules from './pages/inventory/rules'
  import Sales from './pages/sales/sales'
  import DetailSales from './pages/sales/detailSales'
  import SalesCreate from './pages/sales/salesCreate'
  import Users from './pages/users/users'
  import Suppliers from './pages/suppliers/suppliers'
  import SuppliersCreate from './pages/suppliers/suppliersCreate'
  import Transections from './pages/suppliers/transections'
  import Settings from './pages/settings/settings'
  import Reports from './pages/reports/reports'
  import Purchases from './pages/purchases/purchases'
  import PurchasesCreate from './pages/purchases/purchasesCreate'
  import Detail_Purchesas from './pages/purchases/detail_Purchesas'
  import Payments from './pages/payments/payments'
  import Expenses from './pages/expenses/expenses'
  import Customers from './pages/customers/customers'
  import Detail_customers from './pages/customers/detail_customers'
  import Transactions from './pages/customers/transactions'
  import CustomersCreat from './pages/customers/customersCreat'
  import Accounts from './pages/accounts/accounts'
  import Layouts from './components/layouts'

  const App = () => {
    return (
      <BrowserRouter>
        <Routes>
          <Route element={<Layouts />}>
            <Route path="/" element={<Dashbord />} />
            
            {/* Products & Categories */}
            <Route path="/product" element={<Product />} />
            <Route path="/product/ProductCreate" element={<ProductCreate />} />
            
            <Route path="/catagroies" element={<Catagroies />} />

            {/* Inventory */}
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/inventory/adjustments" element={<Adjustments />} />
            <Route path="/inventory/low_stuck" element={<Low_stuck />} />
            <Route path="/inventory/movments" element={<Movments />} />
            <Route path="/inventory/rules" element={<Rules />} />

            {/* Sales */}
            <Route path="/sales" element={<Sales />} />
            <Route path="/sales/detailSales" element={<DetailSales />} />
            <Route path="/sales/SalesCreate" element={<SalesCreate />} />

            {/* Purchases */}
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/purchases/purchasesCreate" element={<PurchasesCreate />} />
            <Route path="/purchases/detail_Purchesas" element={<Detail_Purchesas />} />

            {/* Suppliers */}
            <Route path="/suppliers" element={<Suppliers />} />
            <Route path="/suppliers/SuppliersCreate" element={<SuppliersCreate />} />
            <Route path="/suppliers/transections" element={<Transections />} />

            {/* Customers */}
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/detail_customers" element={<Detail_customers />} />
            <Route path="/customers/transactions" element={<Transactions />} />
            <Route path="/customers/customersCreat" element={<CustomersCreat />} />

            <Route path="/payments" element={<Payments />} />

            <Route path="/expenses" element={<Expenses />} />

            <Route path="/accounts" element={<Accounts />} />

            <Route path="/reports" element={<Reports />} />

            <Route path="/users" element={<Users />} />

            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    )
  }

  export default App
