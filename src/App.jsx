import './App.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './components/Home';
import Paste from './components/Paste';
import Viewpaste from './components/Viewpaste';


function App() {
  
    const router=createBrowserRouter(
      [
        {
          path:"/",
          element:
          <div>
            <Navbar/>
            <Home/>

          </div>
        },

        {
          path:"/pastes",
          element:
          <div>
            <Navbar/>
            <Paste/>

          </div>
        },

        {
          path:"/pastes/:id",
          element:
          <div>
             <Navbar/>
             <Viewpaste/>


          </div>
        },

         {
          path:"*",
          element:
          <div>
             <Navbar/>

          </div>
        },




        





      ]




    );



  return (
   


    <>
     <RouterProvider router={router} />
     
    </>
  )
}

export default App
