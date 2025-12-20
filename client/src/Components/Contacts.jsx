import React,{useState,useEffect} from 'react';
import styled from "styled-components";
import logo from "../assets/logo.png";


export const Contacts = ({contacts,currentUser}) => {

  const [currentUserName ,setCurrentUserName]=useState(undefined);
  const [currentUserImage ,setCurrentUserImage]=useState(undefined);
  const [currentUserSelected ,setCurrentUserSelected]=useState(undefined);

  useEffect(()=>{
    if(currentUser){
      setCurrentUserImage(currentUser.avatarImage);
      setCurrentUserName(currentUser.username);
    }
  },[currentUser])

  // const changeCurrentChat = (index,contact)=>{}

  return (
    <>
    {
      currentUserImage && currentUserName && (
        <Container>
        <div className="brand">
          <img src={logo} alt="logo" />
          <h3>Googly</h3>
        </div>
        <div className="contacts">
          {contacts.map((contact,index)=>{
            return(
              <div className={`contact ${index === currentUserSelected?"selected":""}`} key={index}>
                <div className="avatar">
                <img src={contact.avatarImage} alt='avatar' />
                </div>
                <div className="username">
                  <h3>
                    {contact.username}
                  </h3>
                </div>
              </div>
            )
          })}
        </div>
        <div className="current-user">
                <div className="avatar">
                <img src={currentUserImage} alt='avatar' />
                </div>
                <div className="username">
                  <h2>
                    {currentUserName}
                  </h2>
                </div>
        </div>
        </Container>
      )
    }
  </>
  )
}

const Container =styled.div`
display:grid;
gid-template-columns: 10% 75% 15%;
overflow:hidden;
background-color:hsla(257, 95%, 16%, 1.00);
.brand{
    display:flex;
    align-items:center;
    justify-content:center;
    gap: 1rem;
    img{
      height:2rem;
      }
    h3{
      color:white;
      text-transform:uppercase;
    }
      .c
    }

`