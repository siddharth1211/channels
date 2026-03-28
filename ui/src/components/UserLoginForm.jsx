import React, { useState, useEffect } from 'react';

import { Container, Row, Col, ListGroup, Form, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { userLoginAction } from '../redux';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { userRegisterAction } from '../redux';

const UserLoginForm = () => {
  
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useDispatch()
  const [isHover, setIsHover] = useState(false)
  const { userInfo } = useSelector(state=>state.userLogin)
  const { isLogin } = useSelector(state=>state.userLogin)
  const { userData } = useSelector(state=>state.userProfile)
  const navigate = useNavigate()

  useEffect(()=>{

    console.log("IsHOVER", isHover)
  }, [username, password, isHover])

  const loginController = (e) => {
    e.preventDefault();
    if ((username.length === 0) || (password === 0)){
        alert("username or password not entered!")
    }
    else{

            dispatch(userLoginAction(username, password))


    }

  }
  
     
  return (
    <div>
        <Form onSubmit={loginController}>

            <Form.Group controlId='usernameTextInput'>
                <Form.Label>USERNAME</Form.Label>
                <Form.Control
                type='text'
                value={username}
                onChange={e=>setUsername(e.target.value)}
                />

            </Form.Group>
            <br></br>

            <Form.Group controlId='passwordTextInput'>
                <Form.Label>PASSWORD</Form.Label>
                <Form.Control
                type='password'
                value={password}
                onChange={e=>setPassword(e.target.value)}
                />

            </Form.Group>
            <br></br>
            <Row>
                <Col>
                <Row>
                    <Col md={4}>
                    
                    </Col>
                    <Col md={4}>

                                <Button variant='primary' type='submit' className='text-center flex-d' style={{width:'10rem', textDecoration:isHover? "underline" : "none"}} onMouseLeave={()=>setIsHover(false)} onMouseEnter={()=>setIsHover(true)} >LOGIN</Button>

                    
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

                        <p>create an account 
                            <span>
                                <Link to='/user/register/'>register</Link>
                                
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

export default UserLoginForm
