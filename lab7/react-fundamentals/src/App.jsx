// import Pen from "./components/Pen.jsx";
// import Book from "./components/Book.jsx";
// import Fruits from "./components/Fruits.jsx";
// import { books } from "./data/books.js";
// import { pens } from "./data/pens.js";
// import Event from "./components/Event.jsx";
import Products from "./components/Products.jsx"

// const MyButton = () => {
//   const handleSubmit = () => {
//     let count = 1;
//     console.log("Button Clicked !", count);
//     count++;
//   };

//   return (
//     <button
//       className="bg-black text-white text-xl rounded-md m-4 px-4 py-2"
//       onClick={handleSubmit}
//     >
//       clicked {count} times!
//     </button> //class name is for tailwind css
//   );
// };

export default function App() {
  return (
    <>
      {/*<MyButton/>*/}
      <Products />
    </>
  );
}
