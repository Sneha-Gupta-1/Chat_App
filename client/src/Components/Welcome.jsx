import React,{useState,useEffect} from "react";
import styled from "styled-components";
import Robot from "../assets/Robot.gif";
export const Welcome = ({ currentUser }) => {
  
const [currentUserName, setCurrentUserName] = useState(undefined);
//   const [currentUserImage, setCurrentUserImage] = useState(undefined);

  useEffect(() => {
    if (currentUser) {
    //   setCurrentUserImage(currentUser.avatarImage);
      setCurrentUserName(currentUser.username);
    }
  }, [currentUser]);

  
  return (
    <Container>
      <img src={Robot} alt="Robot" />
      <h1>
        Welcome, <span>{currentUserName}</span> !!!
      </h1>
      <h3>Please select a chat to Start !!!</h3>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  img {
    height: 10rem;
  }
  span {
    color: #4e0eff;
  }
`;
