import React, { useState, useEffect } from 'react';
import { Row, Col, Container, Card, ListGroup, Navbar, Nav, NavDropdown, NavbarBrand } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { userLogoutAction } from '../redux';


const Headers = () => {
  const { userInfo } = useSelector(state=>state.userLogin)
  const { isLogin } = useSelector(state=>state.userLogin)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(()=>{



  }, [isLogin])

  const logoutHandler = (e) => {
    e.preventDefault();
    dispatch(userLogoutAction())

  }


  return (
    <div>
        <Navbar expand='lg' className='lg-navbar-tertiary'>
            <Container>
                <Navbar.Brand href='/'>CHATBOT</Navbar.Brand>
                <Navbar.Toggle aria-controls='basic-navbar-nav' />
                <Navbar.Collapse id='basic-navbar-nav'>
                    <Nav className='me-auto'>
                        <Nav.Link href='/'>HOME</Nav.Link>
                    {isLogin?(
                        <div>
                        <NavDropdown title={userInfo.email} aria-controls='basic-dropdown-nav'>
                        <NavDropdown.Item href='/user/profile/'>profile</NavDropdown.Item>
                        <NavDropdown.Item onClick={logoutHandler} >logout</NavDropdown.Item>


                    
                    </NavDropdown>    


                        </div>
                    ):(
                        <div>
                            <Nav.Link href='/user/login/'>login</Nav.Link>
                        </div>
                    )}    

                    </Nav>
                </Navbar.Collapse>

            </Container>
        </Navbar>
      
    </div>
  )
}

export default Headers
