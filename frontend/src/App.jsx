import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import ProductCategory from "./pages/ProductCategory";
import ProductDetails from "./pages/ProductDetails";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import Certificate from "./pages/Certificate";
import NotFound from "./pages/NotFound";

import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ProductsList from "./pages/admin/ProductsList";
import ProductCreate from "./pages/admin/ProductCreate";
import ProductUpdate from "./pages/admin/ProductUpdate";
import BranchesList from "./pages/admin/BranchesList";
import EnquiriesList from "./pages/admin/EnquiriesList";
import ReviewsList from "./pages/admin/ReviewsList";
import ContactMessages from "./pages/admin/ContactMessages";
import Profile from "./pages/admin/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public site */}
          <Route path="/" element={<Home />} />
          <Route path="/products/:type" element={<ProductCategory />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/certificate" element={<Certificate />} />

          {/* Admin */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/admin/products" element={<ProtectedRoute><ProductsList /></ProtectedRoute>} />
          <Route path="/admin/products/new" element={<ProtectedRoute><ProductCreate /></ProtectedRoute>} />
          <Route path="/admin/products/:id/edit" element={<ProtectedRoute><ProductUpdate /></ProtectedRoute>} />
          <Route path="/admin/branches" element={<ProtectedRoute><BranchesList /></ProtectedRoute>} />
          <Route path="/admin/enquiries" element={<ProtectedRoute><EnquiriesList /></ProtectedRoute>} />
          <Route path="/admin/reviews" element={<ProtectedRoute><ReviewsList /></ProtectedRoute>} />
          <Route path="/admin/messages" element={<ProtectedRoute><ContactMessages /></ProtectedRoute>} />
          <Route path="/admin/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
