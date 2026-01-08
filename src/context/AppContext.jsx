import axios from "axios";
import { createContext, useEffect, useState} from "react";
import React from "react";
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";

export const AppContext = createContext();
const ContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [credit, setCredit] = useState(false);

  const backendurl = import.meta.env.VITE_BACKEND_URL;

  // helper function to persist token
  const saveToken = (newToken) => {
    setToken(newToken);
    if (newToken) {
      localStorage.setItem("token", newToken);
    } else {
      localStorage.removeItem("token");
    }
  };
const navigate=useNavigate()
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  };

  // ✅ Function to load credits
  const loadCreditsData = async () => {
    try {
      const { data } = await axios.get(`${backendurl}/api/user/credits`, {
        headers: { token },
      });
      if (data.success) {
        setCredit(data.credit);
        setUser(data.user);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  };
  const generateImage=async(prompt)=>{
try {
  const {data} =await axios.post(`${backendurl}/api/image/image-generator`,
       { prompt }, {headers:{ token },})
       if (data.success)
         {
        loadCreditsData()
        return data.resultImage
       } else {
        toast.error(data.message)
        loadCreditsData()
        if (data.creditBalance===0) {
          navigate('/buycredit')
        }
       }
} catch (error) {
  console.log(error);
      toast.error(error.response?.data?.message || error.message);
}
  }

  // ✅ Correct place for useEffect
  useEffect(() => {
    if (token) {
      loadCreditsData();
    }
  }, [token]);

  const value = {
    user,
    setUser,
    token,
    setToken,
    saveToken,
    backendurl,
    showLogin,
    setShowLogin,
    credit,
    setCredit,
    loadCreditsData,
    logout,
    generateImage,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default ContextProvider;
