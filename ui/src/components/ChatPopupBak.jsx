import React, { useState, useEffect, useRef } from 'react';
import { Row, Col, Modal, Card, Button, Form, Container } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMessageListAction } from '../redux';
import './ChatPopup.css';


const ChatPopup = (props) => {
  
  
  const scrollRef = useRef(null);
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState(props.old_messages)
  const [isHover, setIsHover] = useState(false)
  const [isHoverButton1, setIsHoverButton1] = useState(false)
  const [isHoverButton2, setIsHoverButton2] = useState(false)
  const { userInfo } = useSelector(state=>state.userLogin)
  const chatSocket = useRef(null)
  const dispatch = useDispatch()
  const { msgList } = useSelector(state=>state.msgData)
  const msgAll = useRef([])
  const [messagesForRender, setMessagesForRender] = useState([]);
  

  const connect_ws = async () => {

    const wsUrl = `ws://127.0.0.1:8001/ws/videoCall/${props.room_name}/?token=${userInfo.access}`;

    chatSocket.current = new WebSocket(wsUrl);

       
    chatSocket.current.onmessage = async (e) => {

        const { type, payload } = JSON.parse(e.data)


         switch(type) {
            case "chat":
                dispatch(fetchMessageListAction(props.room_name))
                setMessagesForRender(prev => [...prev, payload]);
                console.log("message aya!...", payload, e.data, msgAll.current, messagesForRender, msgList)

                break;

            default: {
                console.log(payload, type)

            }


    }
}



  }


useEffect(() => {
  if (props.room_name) {
    msgAll.current = msgList;
    setMessagesForRender(props.old_messages);

    dispatch(fetchMessageListAction(props.room_name));
    connect_ws();
  }

}, [props.room_name, props.show]);


  const closeHandler = (e) => {
    e.preventDefault();
    props.onHide();
  }

  useEffect(() => {
  if (scrollRef.current) {
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }
}, [messagesForRender]);

  const messageHandler = async (e) =>{
    e.preventDefault();

    if (!message.trim()) return;

    console.log("Sending message:", message);

    chatSocket.current.send(JSON.stringify({ type:'chat', payload: message}));

  setMessage("");



  }

   
  return (
    <div>
        <Modal {...props} scrollable aria-labelledby="contained-modal-title-vcenter"
>
            <Modal.Header onClick={closeHandler} closeButton>
                 <Container fluid>
                <Row>
                    <Col>
                    <Row>
                        <Col md={3}>

                        <img src={'http://127.0.0.1:8001' + props.profile.user_image} width='80px' height='50px' style={{borderRadius:'50%'}} />
                        
                        </Col>
                       <Col md={4}>
                       <h5>
                        chat with <span>
                                 <p>{props.profile.username}</p>

                        </span>
                       </h5>
                        

                        
                        </Col>
                        <Col md={2}>
                        
                        </Col>
                        <Col md={1}>
                         
                         <Button >
                         <i className='fas fa-phone' style={{textDecoration:isHoverButton1?"underline":"none"}} onMouseLeave={()=>setIsHoverButton1(false)} onMouseEnter={()=>setIsHoverButton1(true)}></i>
                         </Button>

                        
                        </Col>
                        <Col md={1}>
                        
                        </Col>

                        <Col md={1}>


                        <Button >
                         <i className='fas fa-video' style={{textDecoration:isHoverButton2?"underline":"none"}} onMouseLeave={()=>setIsHoverButton2(false)} onMouseEnter={()=>setIsHoverButton2(true)}></i>
                         </Button>
                        



                        
                        </Col>



                    </Row>
                    
                    
                    </Col>
                </Row>
              </Container>
              
              <Modal.Title id="contained-modal-title-vcenter">
               
              </Modal.Title>

            </Modal.Header>

            <Modal.Body>
                <div ref={scrollRef} id='message-box' style={{width:'34rem', height:'35rem'}} >
                        <Row className='flex-col justify-content'>
                            <Col>
                            {messagesForRender?.map((msg, index)=>(
                                <div>
                                {msg.sender!==userInfo.id?(
                                <div>
                                <Row key={index}>
                                <Col md={4}>
                                <div id='receiver-msg-content-box'>

                                    <p>{msg.content}

                                    </p>



                                </div>


                                
                                
                                
                                </Col>
                                <Col md={4}>

                                
                                
                                
                                </Col>
                                <Col md={4}>

                                
                                
                                
                                </Col>


                            </Row>

                            <Row>
                                <Col md={4}>
                                <div id='receiver-msg-info-box'>

                                    <h7>{msg.humanize_sent_time}
                                        <span>

                                        </span>
                                        <span>
                                          <p>{msg.user_sent}</p>
                                        </span>
                                    </h7>



                                </div>


                                
                                
                                
                                </Col>
                                <Col md={4}>

                                
                                
                                
                                </Col>
                                <Col md={4}>

                                
                                
                                
                                </Col>


                            </Row>

                            </div>
                                
                                 ):(
                                <div>
                                <Row>
                                <Col md={4}>


                                
                                
                                
                                </Col>
                                <Col md={4}>

                                
                                
                                
                                </Col>
                                <Col md={4}>
                                <div id='receiver-msg-content-box'>

                                    <p>{msg.content} 

                                    </p>

                                </div>


                                
                                
                                
                                </Col>


                            </Row>

                            <Row>
                                <Col md={4}>
                                
                                
                                
                                </Col>
                                <Col md={4}>

                                
                                
                                
                                </Col>
                                <Col md={4}>

                                <div id='receiver-msg-info-box'>

                                                                        <h7>{msg.humanize_sent_time}

                                                                            <span>
                                        <div>
                                            
                                        </div>
                                    </span>
                                                                                <span>
                                          <p>{msg.user_sent}</p>
                                        </span>
                                                                        </h7>




                                </div>


                                
                                
                                
                                </Col>


                            </Row>



                                    </div>    
                                 )}
    
                            </div>

                            ))}
                            

                            
                            
                            
                            
                            
                            </Col>

                
                        
                        </Row>





                </div>

            </Modal.Body>

            <Modal.Footer>
                <Container>
                    <Form onSubmit={messageHandler}>
                        <Form.Group size='lg' className='mb-3' controlId='messageExample.Input'>
                            <Form.Label>
                                <h4>MESSAGE</h4>
                            </Form.Label>

                            <Form.Control
                            type='text'
                            value={message}
                            onChange={(e)=>setMessage(e.target.value)}
                            placeholder='...type your message'
                            />


                       </Form.Group>
                    <Row>
                        <Col>
                        <Row>
                            <Col md={10}>
                            
                            </Col>
                            <Col md={2}>

                            <Button variant='primary' type='submit' style={{textDecoration:isHover?"underline":"none"}} onMouseLeave={()=>setIsHover(false)} onMouseEnter={()=>setIsHover(true)} >SEND</Button> 
                            
                            </Col>

                        </Row>
                        
                        
                        </Col>
                    
                    
                    </Row>   

                    </Form>


                </Container>
            </Modal.Footer>




        </Modal>



    </div>
  )
}

export default ChatPopup