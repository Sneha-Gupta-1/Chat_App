import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { loginRoute } from "../Utils/APIRoutes";

function Login() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    username: "",
    password: "",
  });

  const toastOptions = {
    position: "bottom-right",
    autoClose: 8000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };

  useEffect(() => {
    if (localStorage.getItem("chat-app-user")) {
      navigate("/");
    }
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (handleValidation()) {
      const { password, username } = values;
      const { data } = await axios.get(loginRoute, {
        username,
        password,
      });
      if (data.status === false) {
        toast.error(data.msg, toast);
      }
      if (data.status === true) {
        localStorage.setItem("chat-app-user", JSON.stringify(data.user));
        navigate("/");
      }
    }
  };

  const handleChange = (event) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value,
    });
  };

  const handleValidation = () => {
    const { password, username } = values;
    if (username.length === "") {
      toast.error("Email or Password is required", toastOptions);
      return false;
    } else if (password === "") {
      toast.error("Email or Password is required", toastOptions);
      return false;
    }
    return true;
  };

  return (
    <>
      <FormContainer>
        <form
          onSubmit={(event) => {
            handleSubmit(event);
          }}
        >
          <div className="brand">
            <img src={logo} alt="logo" />
            <h1>googly</h1>
          </div>
          <input
            type="text"
            placeholder="Username"
            name="username"
            onChange={(e) => handleChange(e)}
            min="3"
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={(e) => handleChange(e)}
          />
          <button type="submit"> Login User</button>
          <span>
            Don't have an account ? <Link to="/register">register</Link>
          </span>
        </form>
      </FormContainer>
      <ToastContainer />
    </>
  );
}

const FormContainer = styled.div`
height:100vh;
width: 100vw;
display: flex;
flex-direction:column;
justify-content:center;
gap:1rem;
align-items:center;
background-color:hsl(15 0% 14%);
.brand{
    display:flex;
    gap:1rem;
    justify-content:center;
    align-items:center;
      img{
        width:5rem;
        }
      h1{
        color:white;
        text-transform: uppercase;
        }
}
form{
    padding:2rem 4rem;
    display:flex;
    flex-direction:column;
    gap:2rem;
    background-color:#424242;
    border-radius:2rem;
    input{
        background-color: transparent;
        padding:1rem;
        border: 0.1rem solid #617d4a;
        border-radius: 0.4rem;
        color:white;
        width: 100%;
        font-size:1rem;
        &:focus{
            border: 0.1rem solid #6ac3daff
            outline:none;
            }
        
        }
    button{
            padding: 1rem 2rem;
            border-radius:0.4rem;
            font-size:1rem;
            background-color: #6ac3daff;
            color:black;
            border:none;
            text-transform:uppercase;
            font-weight:bold;
            cursor:pointer;
            transition:0.5s ease-in-out;
            &:hover{
                background-color:#94e4f8ff;
                }
            }
    span{
    color:white;
    text-transform:uppercase;
    a{
      color:#4e0eff;
      text-transform:none;
      text-decoration: none;
      font-weight:bold;
     }}
    }

`;
export default Login;
