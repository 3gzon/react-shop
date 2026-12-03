import ProductCard from "../components/ProductCard";

function Home() {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      description: "Over-ear headphones with clear sound for study sessions.",
      price: 79,
      image: "https://picsum.photos/seed/react-shop-headphones/600/400",
      category: "Audio",
    },
    {
      id: 2,
      title: "Mechanical Keyboard",
      description: "A compact keyboard with quiet keys for long coding hours.",
      price: 99,
      image: "https://picsum.photos/seed/react-shop-keyboard/600/400",
      category: "Computers",
    },
    {
      id: 3,
      title: "USB-C Hub",
      description: "Connect a laptop to a monitor, keyboard, and charger.",
      price: 45,
      image: "https://picsum.photos/seed/react-shop-hub/600/400",
      category: "Accessories",
    },
    {
      id: 4,
      title: "Laptop Stand",
      description: "Raises the screen to a more comfortable height.",
      price: 35,
      image: "https://picsum.photos/seed/react-shop-stand/600/400",
      category: "Accessories",
    },
    {
      id: 5,
      title: "Wireless Mouse",
      description: "A light mouse that works well on a desk or laptop.",
      price: 29,
      image: "https://picsum.photos/seed/react-shop-mouse/600/400",
      category: "Computers",
    },
    {
      id: 6,
      title: "Portable Speaker",
      description: "A small speaker for music while you work.",
      price: 59,
      image: "https://picsum.photos/seed/react-shop-speaker/600/400",
      category: "Audio",
    },
  ];

  return (
    <main id="home" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900">Products</h1>
      <p className="mt-2 text-slate-600">
        Sample products for the Unity Tech Hub shop.
      </p>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}

export default Home;
