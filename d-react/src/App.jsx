import React from "react";
import Navbar from "./Components/Navbar";
import Section from "./Components/Section";
import Card from "./Components/card";
import Message from "./Components/Message";
import Givingback from "./Components/Givingback";
import Follow from "./Components/Follow";
import Feedback from "./Components/Feedback";
import Contactus from "./Components/Contactus";





const App =() => {
  return <div className="w-full overflow-hidden ">
    <Navbar  className="text-white"/>
    <Section/>
    <Card/>
    <Message/>
    <Givingback/>
    <Feedback/>
    <Follow/>
    <Contactus/>
  

    
  </div>
};
export default App;
