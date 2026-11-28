// import { useState } from "react";
// import MyButton from "./MyButton";
// import Login from "./pages/Login";
// function App(){
//   const [isLogin,setLogin]=useState(true);

//   return
//     {isLogin ? <Home/> : <Login}>

// }

// export default App;

import { useState } from "react";
import MyButton from "./MyButton";
import Home from "./pages/Home";
import Login from "./pages/Login";

function App() {
  const [isLogin, setLogin] = useState(true);

  return isLogin?<Home setLogin={setLogin} />:<Login setLogin={setLogin}/>;
  



  // return isLogin ? <Home/> : <MyButton />}</div>;

  // return isLogin && <Home/> ;
  return isLogin || <Login/>;




}

export default App;