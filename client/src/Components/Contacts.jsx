import React, { useState, useEffect } from "react";
import styled from "styled-components";
import logo from "../assets/logo.png";
import { Logout } from "./Logout";

export const Contacts = ({ contacts, currentUser ,changeChat}) => {
  const [currentUserName, setCurrentUserName] = useState(undefined);
  const [currentUserImage, setCurrentUserImage] = useState(undefined);
  const [currentUserSelected, setCurrentUserSelected] = useState(undefined);

  useEffect(() => {
    // console.log(contacts);
    if (currentUser) {
      setCurrentUserImage(currentUser.avatarImage);
      setCurrentUserName(currentUser.username);
    }
  }, [currentUser]);

  const changeCurrentChat = (index,contact)=>{
    setCurrentUserSelected(index);
    changeChat(contact);
    // console.log(contact);
  }

  return (
    <>
      {currentUserImage && currentUserName && (
        <Container>
          <div className="brand">
            <img src={logo} alt="logo" />
            <h3>Googly</h3>
          </div>
          <div className="contacts">
            {contacts.map((contact, index) => {
              return (
                <div className={`contact ${
                    index === currentUserSelected ? "selected" : "" }`}
                    key={index}
                    onClick={() => changeCurrentChat(index, contact)}
                >
                  <div className="avatar">
                    <img src={contact.avatarImage} alt="avatar" />
                  </div>
                  <div className="username">
                    <h3>{contact.username}</h3>
                  </div>
                  
                </div>
                
              );
              
            })}
            
            {contacts.map((contact, index) => {
              return (
                <div className={`contact ${
                    index === currentUserSelected ? "selected" : "" }`}
                    key={index}
                    onClick={() => changeCurrentChat(index, contact)}
                >
                  <div className="avatar">
                    <img src={contact.avatarImage} alt="avatar" />
                  </div>
                  <div className="username">
                    <h3>{contact.username}</h3>
                  </div>
                  
                </div>
                
              );
              
            })}
            {contacts.map((contact, index) => {
              return (
                <div className={`contact ${
                    index === currentUserSelected ? "selected" : "" }`}
                    key={index}
                    onClick={() => changeCurrentChat(index, contact)}
                >
                  <div className="avatar">
                    <img src={contact.avatarImage} alt="avatar" />
                  </div>
                  <div className="username">
                    <h3>{contact.username}</h3>
                  </div>
                  
                </div>
                
              );
              
            })}
          </div>
          
          
          <div className="current-user">
            <div className="avatar">
              <img src={currentUserImage} alt="avatar" />
            </div>
            <div className="username">
              <h2>{currentUserName}</h2>
            </div>
            <div className="loggout">
             <Logout/>            
            </div>
          </div>
        </Container>
      )}
    </>
  );
};

const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 75% 15%;
  overflow: hidden;
  background-color: hsla(257, 95%, 16%, 1);
  .brand {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    img {
      height: 2rem;
    }
    h3 {
      color: white;
      text-transform: uppercase;
    }
  }
  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: auto;
    gap: 0.8rem; 
    &::-webkit-scrollbar{
      width:0.2rem;
      &-thumb{
        background-color: #ffffff39;
        width:0.1rem;
        border-radius:1rem;

      }
    }
    .contact {
      background-color: #ffffff39;
      min-height: 5rem;
      width: 90%;
      cursor: pointer;
      border-radius: 0.2rem;
      padding: 0.4rem;
      display: flex;
      gap: 1rem;
      align-items: center;
      transition: 0.5s ease-in-out;
      .avatar{
        img{
          height: 3rem;
        }

      }
      .username{
        h3{
          color:white;
        }
      }
    }
    .selected{
        background-color:#9186f3;
    }
  }
  .current-user{
    background-color:#0d0d30;
    display:flex;
    gap:3rem;
    justify-content:center;
    align-items:center;
    .avatar{
        img{
          height:4rem;
          max-inline-size:100%;
        }
    }
    .username{
        h2{
          color:white;

        }
    }
    .loggout{
    padding-left:1.5rem;
    }
    @media screen and (min-width: 720px) and (max-width: 1080px) {
       gap:0.5rem;
       .username{
        h2{
          font-size:1rem;
        }
       }
    }

  }
`;
