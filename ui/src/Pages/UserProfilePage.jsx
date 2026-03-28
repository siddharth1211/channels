import React, { useState, useEffect } from 'react';
import { Row, Col, Container, ListGroup, Card, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ProfileForm from '../components/ProfileForm';

const UserProfilePage = () => {
   
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { userInfo } = useSelector(state=>state.userLogin)
  const { isLogin } = useSelector(state=>state.userLogin)
  const [isHover, setIsHover] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [updated, setUpdated] = useState(false)
  const [show, setShow] = useState(false)
  
  const { userData } = useSelector(state=>state.userProfile)

  const updateHandler = (e) => {
    e.preventDefault();
    console.log("updating...!")
    setShow(true)
    setUpdating(true)
  }
  

  useEffect(()=>{
       if (!isLogin){
          navigate("/")
       }
  
  
    }, [isLogin])  
  
  return (
    <div>
        <br></br>
        <Container>
            <Row className='flex flex-col justify-content-center'>
                <Col>
                <Row>
                    <Col md={8}>
                    <Card style={{width:'56rem', height:'40rem', fontFamily:'ui-rounded', backgroundColor:'palevioletred'}}>
                        <Card.Header>
                            <h4 className='text-center'>USER PROFILE</h4>
                        </Card.Header>
                        <Card.Body>
                            
                            <Row>
                                <Col>
                                <Row>
                                    <Col md={5}>
                                    <h4>EMAIL:</h4>
                                    </Col>
                                    <Col md={5}>
                                    <h5>{userData.email}</h5>
                                    </Col>

                                </Row>
                                <br></br>
                                <Row>
                                    <Col md={5}>
                                    <h4>USERNAME:</h4>
                                    </Col>
                                    <Col md={5}>
                                    <h5>{userData.username}</h5>
                                    </Col>

                                </Row>
                                <br></br>

                                <Row>
                                    <Col md={5}>
                                    <h4>USER ADDRESS:</h4>
                                    </Col>
                                    <Col md={7}>
                                    <h5>{userData.user_address}</h5>
                                    </Col>

                                </Row>
                                <br></br>

                                <Row>
                                    <Col md={5}>
                                    <h4>ZIP CODE:</h4>
                                    </Col>
                                    <Col md={5}>
                                    <h5>{userData.user_zipcode}</h5>
                                    </Col>

                                </Row>
                                <br></br>

                                <Row>
                                    <Col md={5}>
                                    <h4>CONTACT:</h4>
                                    </Col>
                                    <Col md={5}>
                                    <h5>{userData.user_contact}</h5>
                                    </Col>

                                </Row>
                                <br></br>
                                <Row>
                                    <Col md={5}>
                                    <h4>USER IMAGE:</h4>
                                    </Col>
                                    <Col md={5}>
                                    <Card.Img src={`http://127.0.0.1:8001` + userData.user_image} width='200px' height='120px' />
                                    </Col>

                                </Row>
                                <br></br>







                                
                                
                                
                                
                                </Col>





                            </Row>

                        <Row>
                            <Col>
                            <Row>
                                <Col md={4}>
                                
                                </Col>
                                <Col md={4}>

                                    <Button type='button' variant='primary' style={{width:'14rem', textDecoration:isHover?"underline":"none"}} onMouseEnter={()=>setIsHover(true)} onMouseLeave={()=>setIsHover(false)}  onClick={updateHandler}>UPDATE</Button>
                                     

                                
                                </Col>
                                <Col md={4}>

                                <ProfileForm show={show} onShow={()=>setShow(true)} onHide={()=>setShow(false)} />
                                
                                </Col>




                            </Row>
                            
                            
                            
                            </Col>
                        
                        
                        </Row>    



                        </Card.Body>

                        









                    </Card>
                    
                    
                    
                    
                    </Col>
                    <Col md={4}>
                    
                    
                    </Col>
                </Row>



                
                
                
                
                </Col>

            </Row>
        </Container>


      
    </div>
  )
}

export default UserProfilePage
