function Login({setIsLoggedIn}){
  function handleSubmit(e){
       e.preventDefault();
       console.log("form submit");
       setIsLoggedIn(true);
  }
  return(
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name: </label>
          <input type="text" id="name"/>
        </div>
        <div>
          <label htmlFor="password">Password: </label>
          <input type="password" id="password"/>
        </div>
        <button type="submit">Login</button>
      </form>
    </>
  )
}
export default Login;