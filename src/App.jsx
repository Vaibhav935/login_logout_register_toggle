import React, { useState } from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
import Login from "./components/Login  - Register/Login";
import Register from "./components/Login  - Register/Register";
import App2 from "./components/Login  - Register/App2";

const App = () => {
  const data = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661589932346-20fb0a8c13e4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=667",
      intro: "",
      tag: "Satisfied",
      color: "royalblue",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661665318707-d681aa75e137?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro: "",
      tag: "Unreserved",
      color: "orange",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661777761534-af2d40fc199e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro: "",
      tag: "Underbanked",
      color: "royalblue",
      color: "lightgreen",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro: "",
      tag: "Underwork",
      color: "crimson",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661627522817-99a84c5c77e7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      intro: "",
      tag: "Coffeewithwork",
      color: "pink",
    },
  ];

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    // <div>
    //   {/* {toggle ? <Login setToggle={setToggle} users={data}/> : <Register setToggle={setToggle}/>} */}
    //   {toggle ? <Section1 users={data}/> :  <App2/>}
    //   {/* <Section1 users={data}/>
    //   <Login/>
    //   <Register/> */}
    // </div>

    <div>
      {isLoggedIn ? (
        <Section1 users={data} logout={setIsLoggedIn} />
      ) : (
        <App2 setIsLoggedIn={setIsLoggedIn} />
      )}
    </div>
  );
};

export default App;
