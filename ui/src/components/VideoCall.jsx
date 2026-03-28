import React, { useState, useEffect, useRef } from 'react';
import { Modal, Container, Row, Col, Button } from 'react-bootstrap';
import ChatPopup from './ChatPopup';
import { useSelector, useDispatch } from 'react-redux';
import CallController from '../webrtc/callController';

const VideoCall = (props) => {
  
  const dispatch = useDispatch()
  const { userInfo } = useSelector(state=>state.userLogin)
  const { userData } = useSelector(state=>state.userProfile)
  const [calling, setCalling] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [connected, setConnected] = useState(false)
  const [isHover1, setIsHover1] = useState(false)
  const [isHover2, setIsHover2] = useState(false)
  const [showVideo, setShowVideo] = useState(false);
  const callControllerRef = useRef(null); 
  
  

  const closeVideoHandler = () => {
    props.ckt.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };
    props.onHide()


  }

    const acceptCall = async () => {
  
    if (props.cc?.remoteStream) {
    props.remotevideo.srcObject = props.cc.remoteStream;
  }

  props.cc.acceptCall();



}  


  const callAcceptHandler = () =>{
    setAccepted(true)

    props.ckt.send(
      JSON.stringify({
        type: 'accept-pre-offer',
        payload: "this is accept pre-offer message",
        senderId: userInfo?.id,
        receiverId: props.callie_profile?.id
      })
    );
    
    setTimeout(()=>{

          props.call_accept_action();
          acceptCall();



    }, 300)
  }

  const callRejectHandler = () => {

      props.ckt.send(
      JSON.stringify({
        type: 'reject-offer',
        payload: "this is reject offer message",
        senderId: userInfo?.id,
        receiverId: props.callie_profile?.id
      })
    );

    setTimeout(()=>{
      props.ckt.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };

      props.onHide();
    }, 2000)



  }


  useEffect(()=> {

    console.log("===>", props, )

    if (props.incoming==="true"){
        console.log("call received !", userInfo.id, props.localvideo, props.remotevideo)


    }

    if (props.cc?.localStream) {
    props.localvideo.srcObject = props.cc.localStream;
  }



  }, [props.incoming, props.caller, props.callie, props.localvideo, props.remotevideo])

  return (
    <div>

        <Modal {...props} fullscreen={true} scrollable aria-labelledby="contained-modal-title-vcenter" centered>
         
         <Modal.Header closeButton onClick={closeVideoHandler}>
            <Modal.Title id="contained-modal-title-vcenter">


            </Modal.Title>

         </Modal.Header>
         <Modal.Body>
         <div>
        {(props.call_accepted==="accepted")?(
          <div>
            <h2>CALL ACCEPTED!!!</h2>
              <div>
            <Row>
              <Col>
              <Row>
                <Col md={5}>

                <div>
                <video ref={props.localvideo} autoPlay playsInline style={{width:200}} />
                
                </div>

                
                
                </Col>
                <Col md={5}>

                <div>

                <video ref={props.remotevideo} autoPlay playsInline style={{width:200}} />
                
                </div>

                
                
                </Col>


              </Row>
              
              
              </Col>
            </Row>

              </div>  

          



          </div>  
        ):(
          <div>

            <Row>
         <Col>
          {(props.caller &&  props.callie)?(
          <div>

        <Row>
           <Col md={4}>

           
           </Col>
            <Col md={4}>
            <h4>CALLING.....

              <span>

                <img src={'http://127.0.0.1:8001' + props.callie_profile.user_image} style={{borderRadius:'50%'}} height='200px' weight='300px' />

                <h5>
                  {props.callie_profile.username}
                </h5>


              </span>
            </h4>
           
           </Col>
          <Col md={4}>

                     
           </Col>


           
           </Row>    

         <Row>
         <Col md={4}>

         <Button variant='primary' type="button" onClick={callAcceptHandler}>ACCEPT</Button>
         
         </Col>
         <Col md={4}>
         
         </Col>
         <Col md={4}>

         <Button variant='primary' type="button" onClick={callRejectHandler}>REJECT</Button>
         
         
         </Col>
         
         
         </Row>
         </div>
         ):(
           <div>

           <Row>
           <Col>
           <Row>
           <Col md={4}>
           <h5>
           
           <img src={'http://127.0.0.1:8001' + userData.user_image} style={{borderRadius:'50%'}} height='200px' weight='300px' />

           <span>
            <p>{userData.username}</p>
           
           </span>
           
           </h5>
           
           </Col>
            <Col md={4}>
            <h4>CALLING.....</h4>
           
           </Col>
          <Col md={4}>

          <h5>
           
           <img src={'http://127.0.0.1:8001' + props.callie_profile.user_image} style={{borderRadius:'50%'}} height='200px' weight='300px' />

           <span>
            <p>{props.callie_profile.username}</p>
           
           </span>
           
           </h5>

           
           </Col>


           
           </Row>
          
           
           
           
           </Col>
      
           
           
           </Row>



            </div>

        )}
         
         
         </Col>
                  
         </Row>

          </div>  
        )}  
         
         
         </div>

         
          <p></p>



         </Modal.Body>

         <Modal.Footer>
            <Container fluid>
                <Row>
                    <Col>
                    <Row className='text-left justify-content flex-col'>
                        <Col md={1}>

                                <Button >
                                <i className='fas fa-laptop' ></i>
                                </Button>



                        
                        
                        </Col>
                        <Col md={1}>

                                                        <Button >
                                <i className='fas fa-headphones' ></i>
                                </Button>


                        
                        
                        </Col>
                                                <Col md={3}>
                        
                        
                        </Col>


                    </Row>
                    
                    
                    
                    </Col>
                </Row>
            </Container>

         </Modal.Footer>





        </Modal>




    </div>
  )
}

export default VideoCall