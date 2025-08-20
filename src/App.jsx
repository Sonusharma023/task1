import {BrowserRouter , Routes , Route} from "react-router-dom"
import Home from "./pages/Home"
import UserAuth from "./pages/UserAuth"
import Account from "./pages/Account"
const App = () => {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/sign-up" element={<UserAuth type="sign-up" />} />
    <Route path="/sign-in" element={<UserAuth type="sign-in"/>} />
    <Route path="/profile" element={<Account />} />
   </Routes>
   </BrowserRouter>
  )
}

export default App