import React, { useState, useEffect } from 'react';

import { Container, Row, Col, ListGroup, Form, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { userLoginAction } from '../redux';
import { Link } from 'react-router-dom';
import { userRegisterAction } from '../redux';

const UserRegisterForm = () => {
  
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [password2, setPassword2] = useState("")
  const dispatch = useDispatch()
  const [isHover, setIsHover] = useState(false)
  

  useEffect(()=>{

    console.log("IsHOVER", isHover)
  }, [username, password, isHover])

  const registerController = (e) => {
    e.preventDefault();
    if ((username.length === 0) || (password.length === 0) || (email.length === 0)){
        alert("username or password not entered!")
    }
    else{

            dispatch(userRegisterAction(username, email, password, password2))


    }

  }
  
     
  return (
    <div>
        <Form onSubmit={registerController}>

            <Form.Group controlId='usernameTextInput'>
                <Form.Label>USERNAME</Form.Label>
                <Form.Control
                type='text'
                value={username}
                onChange={e=>setUsername(e.target.value)}
                />

            </Form.Group>
            <br></br>
            <Form.Group controlId='emailTextInput'>
                <Form.Label>EMAIL</Form.Label>
                <Form.Control
                type='email'
                value={email}
                onChange={e=>setEmail(e.target.value)}
                />

            </Form.Group>
            <br></br>

            <Form.Group controlId='userPasswordInput'>
                <Form.Label>PASSWORD</Form.Label>
                <Form.Control
                type='password'
                value={password}
                onChange={e=>setPassword(e.target.value)}
                />

            </Form.Group>
            
            <br></br>

            <Form.Group controlId='passwordTextInput'>
                <Form.Label>PASSWORD CONFIRM</Form.Label>
                <Form.Control
                type='password'
                value={password2}
                onChange={e=>setPassword2(e.target.value)}
                />

            </Form.Group>
            <br></br>
            <Row>
                <Col>
                <Row>
                    <Col md={4}>
                    
                    </Col>
                    <Col md={4}>

                                <Button variant='primary' type='submit' className='text-center flex-d' style={{width:'10rem', textDecoration:isHover? "underline" : "none"}} onMouseLeave={()=>setIsHover(false)} onMouseEnter={()=>setIsHover(true)} >REGISTER</Button>

                    
                    </Col>
                    <Col md={4}>
                    
                    </Col>


                </Row>
                <Row>
                    <Col>
                    <Row>
                        <Col md={4}>
                        
                        </Col>
                        <Col md={6}>

                        <p>already an account 
                            <span>
                                <Link to='/user/login/'>login</Link>
                                
                            </span>
                        </p>
                        
                        </Col>
                        <Col md={2}>
                        
                        </Col>


                    </Row>
                    
                    
                    </Col>
                </Row>
                
                </Col>
            </Row>











        </Form>
      
    </div>
  )
}

export default UserRegisterForm
