import React, { useState, useEffect, useRef } from 'react';
import { Row, Col, Modal, Container, Button, Form } from 'react-bootstrap';
import CallController from '../webrtc/callController';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMessageListAction } from '../redux';
import VideoCall from './VideoCall';
import './ChatPopup.css';

const ChatPopup = (props) => {
  const scrollRef = useRef(null);

  const [message, setMessage] = useState("");
  const [flag, setFlag] = useState(false)
  const [isHoverButton1, setIsHoverButton1] = useState(false)
  const [isHoverButton2, setIsHoverButton2] = useState(false)
  const [initiateVideoCall, setInitiateVideoCall] = useState(false)
  const [inComing, setInComing] = useState(false)
  const [caller, setCaller] = useState("")
  const [callie, setCallie] = useState("")
  const [accepted, setAccepted] = useState(false)
  const callControllerRef = useRef(null); 
  const { userInfo } = useSelector(state => state.userLogin);
  const { msgList } = useSelector(state => state.msgData);
  const [showVideo, setShowVideo] = useState(false)
  const localRef = useRef(null)
  const remoteRef = useRef(null)
  const dispatch = useDispatch();
  const chatSocket = useRef(null);

  // ====================== AUTO SCROLL TO BOTTOM ======================
  useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;

    // Small delay so new messages are rendered first
    setTimeout(() => {
      box.scrollTo({
        top: box.scrollHeight,
        behavior: 'smooth',        // change to 'auto' if you want instant scroll
      });
    }, 50);
  }, [msgList]);

  // start the call 

  const startCall = async () => {
    console.log("CALLING...........")
    await callControllerRef.current.startCall();

    localRef.current.srcObject = callControllerRef.current.attachLocalMedia()


  }

  const acceptCall = async () => {
  
    if (callControllerRef.current?.remoteStream) {
    remoteRef.current.srcObject = callControllerRef.current.remoteStream;
  }

  callControllerRef.current.acceptCall();



}  


  // ====================== WEBSOCKET CONNECTION ======================
  useEffect(() => {
    if (!props.room_name || !userInfo?.access) return;

    const wsUrl = `ws://127.0.0.1:8001/ws/videoCall/${props.room_name}/?token=${userInfo.access}`;

    if ((!callControllerRef.current) && (props.room_name))  {
        
    const wsUrl = `ws://127.0.0.1:8001/ws/videoCall/${props.room_name}/?token=${userInfo.access}`;

    chatSocket.current = new WebSocket(wsUrl);

    callControllerRef.current = new CallController(chatSocket.current);

      
    }

    const cc = callControllerRef.current;

        if (cc?.localStream) {
    localRef.current.srcObject = cc.localStream;
  }




    chatSocket.current = new WebSocket(wsUrl);

    chatSocket.current.onopen = () => {
      console.log("✅ WebSocket connected");
    };

    chatSocket.current.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        console.log("MESSAGE", data, initiateVideoCall)
        setInitiateVideoCall(true)
        if (data.type === "chat") {
          dispatch(fetchMessageListAction(props.room_name));
        }
        else if((data.type==="pre-offer") && (userInfo.id===data.receiverId)){
          console.log("PRE-OFFER Message", data, initiateVideoCall, userInfo.id)
          setTimeout(()=>{
            setInitiateVideoCall(true)
            setInComing(true)
            setCaller(data.senderId)
            setCallie(data.receiverId)
            
          }, 50)
        }
        else if((data.type==="reject-offer") && (userInfo.id===data.receiverId)){
          console.log("PRE-OFFER Message", data, initiateVideoCall, userInfo.id)
          setTimeout(()=>{
            setInitiateVideoCall(false)
            setInComing(true)
            setCaller("")
            setCallie("")
            alert("call reject by user")
            
          }, 50)
        }
      else if((data.type==="accept-pre-offer") && (userInfo.id===data.receiverId)){
          console.log("PRE-OFFER Message", data, initiateVideoCall, userInfo.id)
          setTimeout(()=>{
          setAccepted(true)

          }, 50)
        }
      else if((data.type==="offer") && (userInfo.id===data.receiverId)){
          console.log("OFFER Message", data, initiateVideoCall, userInfo.id)
          cc.receiveOffer(data.payload);

        }

      else if((data.type==="answer") && (userInfo.id===data.receiverId)){
          console.log("answer Message", data, initiateVideoCall, userInfo.id)
          
          cc.receiveAnswer(data.payload);


        }
      
      else if (data.type==="ice-candidate"){
          console.log("ice candidate", data, initiateVideoCall, userInfo.id)

          cc.addIceCandidate(data.payload);



        }
  


  
  

      } catch (err) {
        console.error("Error parsing message:", err);
      }
    };

    if (props.room_name){
                dispatch(fetchMessageListAction(props.room_name));
    }

    chatSocket.current.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };

    chatSocket.current.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    // Cleanup when component unmounts or room changes
    return () => {
      chatSocket.current?.close();
    };
  }, [props.room_name, userInfo?.access, dispatch, message, initiateVideoCall, caller, callie, accepted, localRef, remoteRef]);

  // ====================== SEND MESSAGE ======================
  const messageHandler = (e) => {
    e.preventDefault();
    if (!message.trim() || !chatSocket.current) return;

    chatSocket.current.send(
      JSON.stringify({
        type: 'chat',
        payload: message,
      })
    );

    setMessage("");
  };

  const videoCallHandler = () => {
    console.log("VIDEO CALL===>")
    setInitiateVideoCall(true)
    setFlag(true)
    chatSocket.current.send(
      JSON.stringify({
        type: 'pre-offer',
        payload: "this is pre offer message",
        senderId: userInfo?.id,
        receiverId: props.profile?.id
      })

    );

  }

  return (
    <Modal
      show={props.show}
      onHide={props.onHide}
      scrollable
      aria-labelledby="contained-modal-title-vcenter"
      size="lg"
      centered
    >
      {/* ==================== HEADER ==================== */}
      <Modal.Header closeButton>
        <Container fluid>
          <Row className="align-items-center">
            <Col md={3}>
              <img
                src={'http://127.0.0.1:8001' + props.profile?.user_image}
                width="70px"
                height="70px"
                style={{ borderRadius: '50%', objectFit: 'cover' }}
                alt="profile"
              />
            </Col>
            <Col md={6}>
              <h5 className="mb-0">
                Chat with <strong>{props.profile?.username}</strong>
              </h5>
            </Col>
            <Col md={3} className="text-end">

                                     <Button onClick={videoCallHandler} >
                                     <i className='fas fa-phone' style={{textDecoration:isHoverButton1?"underline":"none"}} onMouseLeave={()=>setIsHoverButton1(false)} onMouseEnter={()=>setIsHoverButton1(true)}></i>
                                     </Button>
            
            
            </Col>
          </Row>
        </Container>
      </Modal.Header>

      {/* ==================== CHAT BODY ==================== */}
      <Modal.Body style={{ padding: 0 }}>
        
        <div
          ref={scrollRef}
          id="message-box"
          style={{
            height: '420px',
            overflowY: 'auto',
            padding: '15px',
            backgroundColor: '#f8f9fa',
          }}
        >
          {Array.isArray(msgList) &&
            msgList.map((msg, index) => (
              <div key={index} className="mb-3">
                {msg.sender !== userInfo?.id ? (
                  // Received Message
                  <div>
                    <Row>
                      <Col md={8}>
                        <div className="receiver-msg-content-box p-3 rounded">
                          <p className="mb-0">{msg.content}</p>
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col md={8}>
                        <small className="text-muted">
                          {msg.humanize_sent_time} • {msg.user_sent}
                        </small>
                      </Col>
                    </Row>
                  </div>
                ) : (
                  // Sent Message (Your message)
                  <div style={{ textAlign: 'right' }}>
                    <Row>
                      <Col md={{ span: 8, offset: 4 }}>
                        <div className="sender-msg-content-box p-3 rounded">
                          <p className="mb-0">{msg.content}</p>
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col md={{ span: 8, offset: 4 }}>
                        <small className="text-muted">
                          {msg.humanize_sent_time}
                        </small>
                      </Col>
                    </Row>
                  </div>
                )}
              </div>
            ))}
        </div>
      </Modal.Body>

      {/* ==================== FOOTER (Input) ==================== */}
      <Modal.Footer>
        <Form onSubmit={messageHandler} style={{ width: '100%' }}>
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message here..."
              size="lg"
            />
          </Form.Group>

          <div className="text-end">
            <Button variant="primary" type="submit" size="lg">
              SEND
            </Button>
          </div>
        </Form>
      </Modal.Footer>
      <div>

      <div>

       <VideoCall show={initiateVideoCall} caller={caller?caller:null} callie={callie?callie:null} 
        ckt={chatSocket.current} 
        onHide={()=>{
          setInitiateVideoCall(false)
          setCaller("")
          setCallie("")
          setFlag(false)
          setAccepted(false)
        }} 
        incoming={inComing?"true":"false"}
        callie_profile={props.profile}
        call_accepted={accepted?"accepted":"not-accepted"}
        call_accept_action={()=>{
          setAccepted(true)
        }}
        room_name={props.room_name}
        cc={initiateVideoCall?callControllerRef:null}

         />
      </div>

       
       
      </div>

 
    </Modal>
  
  );
};

export default ChatPopup;