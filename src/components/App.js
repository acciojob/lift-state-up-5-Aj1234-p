import Login from './Login.jsx';
import { useState } from 'react';
function App(){
  const [isLoggedIn,setIsLoggedIn] = useState(false);
  return(
    <>
      <h1>Parent Component</h1>
      {  !isLoggedIn && <Login setIsLoggedIn={setIsLoggedIn}/> }
      <p>
        {
          isLoggedIn && <span>You are logged in!</span> 
        }
      </p>
    </>
  )
}
export default App;