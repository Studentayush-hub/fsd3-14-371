import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

 return (
   <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
     <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-gray-900">
       Total {products.length} Products found
     </h1>

     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
       {products.map((item) => (
         <div
           key={item.id ?? item.title}
           className="flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
         >
           <div>
             <img
               src={item.thumbnail}
               alt={item.title}
               className="h-48 w-full object-cover"
             />

             <div className="p-4">
               <div className="flex items-start justify-between gap-2">
                 <h2 className="line-clamp-1 text-lg font-semibold text-gray-900">
                   {item.title}
                 </h2>
                 <span className="shrink-0 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                   ★ {item.rating}
                 </span>
               </div>

               <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                 {item.description}
               </p>
             </div>
           </div>

           <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
             <span className="text-lg font-bold text-gray-900">
               ${item.price}
             </span>

             <button
               type="button"
               className="cursor-pointer rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 active:scale-95"
             >
               Add to cart
             </button>
           </div>
         </div>
       ))}
     </div>
   </div>
 );
};
export default Products;


// two hooks: useeffect and usestate and they work as like constructor but called multiple times when it's need.
//fetch :it fetches data from any websites.

