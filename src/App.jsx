import { useEffect, useState } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

const cartStorageKey = "react-shop-cart";

function getStoredCart() {
  const savedCart = localStorage.getItem(cartStorageKey);

  if (!savedCart) {
    return [];
  }

  try {
    const parsedCart = JSON.parse(savedCart);

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart;
  } catch (error) {
    return [];
  }
}

function App() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState(getStoredCart);

  useEffect(() => {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }, [cart]);

  function handleLogin(user) {
    setCurrentUser(user);
  }

  function handleLogout() {
    setCurrentUser(null);
    navigate("/login");
  }

  function addToCart(product, quantity) {
    setCart((currentCart) => {
      const amount = Number(quantity);

      if (!product || product.stock < 1 || amount < 1) {
        return currentCart;
      }

      const existingItem = currentCart.find((item) => item.id === product.id);
      const nextQuantity = Math.min(
        (existingItem ? existingItem.quantity : 0) + amount,
        product.stock,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, ...product, quantity: nextQuantity }
            : item,
        );
      }

      return [...currentCart, { ...product, quantity: nextQuantity }];
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  }

  function increaseQuantity(productId) {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id !== productId || item.quantity >= item.stock) {
          return item;
        }

        return { ...item, quantity: item.quantity + 1 };
      }),
    );
  }

  function decreaseQuantity(productId) {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id !== productId || item.quantity <= 1) {
          return item;
        }

        return { ...item, quantity: item.quantity - 1 };
      }),
    );
  }

  function clearCart() {
    setCart(() => []);
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 text-slate-900">
      <Navbar
        currentUser={currentUser}
        handleLogout={handleLogout}
        cart={cart}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route
          path="/products/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />
        <Route
          path="/login"
          element={<Login currentUser={currentUser} handleLogin={handleLogin} />}
        />
        <Route
          path="/register"
          element={<Register currentUser={currentUser} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              currentUser={currentUser}
              removeFromCart={removeFromCart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              clearCart={clearCart}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute currentUser={currentUser}>
              <Checkout
                currentUser={currentUser}
                cart={cart}
                clearCart={clearCart}
              />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute currentUser={currentUser}>
              <MyOrders currentUser={currentUser} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
