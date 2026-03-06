// import { useState } from "react";
// import Login from "./Modals/products"

// function App() {
//   const names = [
//     { firstname: 'lean', lastname: 'velasco' },
//     { firstname: 'paul', lastname: 'majellano' },
//   ];

//   const [showAdvance, setShowAdvance]= useState(true);
//   const [showLoginModal, setshowLoginModal]= useState(false);

//   const openLoginModal = () => {
//     setshowLoginModal(true);
//   }

//   const closeLoginModal = () => {
//     setshowLoginModal(false);
//   }


//   return (
//     <>
//       <div className="flex justify-center">
//         <button className="bg-green-500 px-5 py-2 rounded cursor-pointer text-white" onClick={openLoginModal}>Login</button>
//       </div>
//       <div className="flex justify-center mt-30">
//         <div>
//           {names.map(name => (

//             <h1>{name.firstname}  {name.lastname}</h1>
//           ))}
//           <div>
//             <button className="bg-gray-700 px-5 py-2 rounded-full cursor-pointer text-white" onClick={()=> setShowAdvance(!showAdvance)}>toggle</button>
//           </div>
//           {showAdvance ? ('on') : ('off')}
//         </div>
//       </div>
//       {showLoginModal && <Login onClose={closeLoginModal}/>}
//     </>
//   )
// }
// export default App






import { useState } from "react";
import Products from "./components/products"
import About from "./components/about"
import Contact from "./components/contacts"
import Footer from "./components/footer"

function App() {

  const [showLoginModal, setshowLoginModal] = useState(false);
  const [showEdiMOdal, setshowEditnModal] = useState(false);
  const [selectedName, setselectedName] = useState(null);


  const openLoginModal = () => {
    setshowLoginModal(true);
  }
  const closeLoginModal = () => {
    setshowLoginModal(false);
  }

  const openEditModal = (name) => {
    setselectedName(name)
    setshowEditnModal(true);
  }
  
  const closeEditModal = () => {
    setshowEditnModal(false);
  }




  return (
    <>
      <div className="flex justify-center">
        <div className="flex justify-between fixed z-index-50 px-6 pb-3 w-full rounded-lg pt-3 bg-amber-50/30">
          <div className="">
            <h1 className="font-ligth text-4xl text-black"onClick={openEditModal }>Merks</h1>
          </div>
          <div className="mt-3 flex gap-2">
            <ul className="flex font-semibold text-sm sm:text-base gap-4">
              <li>
                <a href="#home" className="hover:text-green-600">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-green-600">
                  Products
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-green-600">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-600">
                  Contacts
                </a>
              </li>
              <li className="hover:text-green-600 cursor-pointer">
                Cart
              </li>
            </ul>
            <input className="w-[15vw] bg-white text-center rounded-lg" type="text" placeholder="Search Products" />
          </div>
        </div>
        <div className="">
          <img className="h-screen w-[100vw]" src="https://storage.googleapis.com/s8partner-pm_wp/1/2015/01/Banner-SoullandAW15.jpg" alt="7evelyn" />
        </div>

      </div>
      

      {<Products />}
      {<About />}
      {<Contact />}
      {<Footer />}
      {showLoginModal && <Login onClose={closeLoginModal} />}
    </>
  )
}
export default App;
