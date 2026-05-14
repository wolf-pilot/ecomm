import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import { Toaster } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { useEffect } from "react";
import { setUser } from "./store/userSlice";

function App() {
  const serverUrl = process.env.REACT_APP_SERVER_URL;
  const token = useSelector(state => state.user.token);

  const dispatch = useDispatch();

  const fetchUserDetails = async() => {
    const response = await axios.get(serverUrl + "/api/user-details");

    if(response.data.success){
      dispatch(setUser(response.data.data));
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [token]);
  return (
    <main>
      <Toaster />
      <Header />
      <div className="pt-16">
        <Outlet />
      </div>
    </main>
  );
}

export default App;
