import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import loader from "../assets/loading.gif";
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { setAvatarRoute } from "../Utils/APIRoutes";

export default function SetAvatar() {
  const navigate = useNavigate();
  const [avatars, setAvatars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAvatar, setSelectedAvatar] = useState(undefined);

  const toastOptions = {
    position: "bottom-right",
    autoClose: 5000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };

  // ✅ Function to fetch random avatars from DiceBear
  useEffect(() => {
    const fetchAvatars = async () => {
      const data = [];
      for (let i = 0; i < 4; i++) {
        const seed = Math.random().toString(36).substring(2, 15);
        // You can change `lorelei` to any DiceBear style like "adventurer", "bottts", etc.
        const avatarUrl = `https://api.dicebear.com/9.x/lorelei/svg?seed=${seed}`;
        data.push(avatarUrl);
      }
      setAvatars(data);
      setIsLoading(false);
    };
    fetchAvatars();
  }, []);

  const setProfilePicture = async () => {
    if (selectedAvatar === undefined) {
      toast.error("Please select an avatar first!", toastOptions);
      return;
    }
    // Example: send selected avatar to backend
    const user = JSON.parse(localStorage.getItem("chat-app-user"));
    const { data } = await axios.post(`${setAvatarRoute}/${user._id}`, {
      avatar: avatars[selectedAvatar],
    });
    toast.success("Avatar set successfully!", toastOptions);
    if (data.isSet) {
      const updatedUser = {
        ...user,
        isAvatarImageSet: true,
        avatarImage: data.avatar,
      };
      localStorage.setItem("chat-app-user", JSON.stringify(updatedUser));
      toast.success("Avatar set successfully!", toastOptions);
      navigate("/");
    } else {
      toast.error("Error Setting an Avatar. Please try Again", toastOptions);
    }
  };

  return (
    <>
      {isLoading ? (
        <Container className="loader">
          <img src={loader} alt="loader" className="loader" />
        </Container>
      ) : (
        <Container>
          <div className="title-container">
            <h1>Pick an avatar as your profile picture</h1>
          </div>
          <div className="avatars">
            {avatars.map((avatar, index) => (
              <div
                key={index}
                className={`avatar ${
                  selectedAvatar === index ? "selected" : ""
                }`}
                onClick={() => setSelectedAvatar(index)}
              >
                <img src={avatar} alt={`avatar-${index}`} />
              </div>
            ))}
          </div>
          <button className="submit-btn" onClick={setProfilePicture}>
            Set as Profile Picture
          </button>
        </Container>
      )}
      <ToastContainer />
    </>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  background-color: #131324;
  height: 100vh;
  width: 100vw;

  .loader {
    max-inline-size: 100%;
  }

  .title-container h1 {
    color: white;
  }

  .avatars {
    display: flex;
    gap: 2rem;
  }

  .avatar {
    border: 0.4rem solid transparent;
    border-radius: 50%;
    padding: 0.3rem;
    transition: 0.3s ease-in-out;
    cursor: pointer;
  }

  .avatar img {
    height: 6rem;
  }

  .selected {
    border: 0.4rem solid #4e0eff;
  }

  .submit-btn {
    background-color: #4e0eff;
    color: white;
    padding: 1rem 2rem;
    border: none;
    border-radius: 0.4rem;
    cursor: pointer;
    font-weight: bold;
    transition: 0.3s ease-in-out;
  }

  .submit-btn:hover {
    background-color: #997af0;
  }
`;
