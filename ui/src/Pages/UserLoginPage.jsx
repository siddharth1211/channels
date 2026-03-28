import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import UserLoginForm from '../components/UserLoginForm';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';



const UserLoginPage = () => {

  const { userInfo } = useSelector(state=>state.userLogin)
  const { isLogin } = useSelector(state=>state.userLogin)
  const navigate = useNavigate()
  
  
  useEffect(()=>{
     if (isLogin === true){
        navigate("/")
     }


  }, [isLogin])  

  return (
    <div>
        <Container fluid>
            <Row className='flex flex-col justify-content-center-md'>
                <Col>
                <Row>
                    <Col>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <br></br>
                    <Row>
                        <Col md={4}>
                        
                        </Col>
                        <Col md={4}>

                        <Card style={{width:'34rem', height:'22rem'}}>
                        <Card.Header>
                            <h4 className='text-center'>USER LOGIN PAGE</h4>
                        </Card.Header>
                        <Card.Body>

                            <UserLoginForm />
                            
                        </Card.Body>



                    </Card>

                        
                        </Col>
                        <Col md={4}>
                        
                        </Col>


                    </Row>



                    
                    
                    </Col>



                </Row>
                
                           
                </Col>

             </Row>






        </Container>

    </div>
  )
}

export default UserLoginPage