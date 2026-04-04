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
  const [senderId, setSenderId] = useState(false)
  const [receiverId, setReceiverId] = useState(false)
  const chatSocket = useRef(null);
  const localRef = useRef(null)
  const remoteRef = useRef(null)
  const callControllerRef = useRef(null);
  const pcRef = useRef(null);

    const iceServers = [
   //   { urls: "stun:stun.l.google.com:19302" },
      {urls: ["stun:stun1.l.google.com:19302", "stun:stun2.l.google.com:19302"]},

      //{ urls: "turn:turn.yourserver.com:3478", username: "user", credential: "pass" }
    ];

  const pc = new RTCPeerConnection({ iceServers });
  
  pcRef.current = pc;



  const closeVideoHandler = () => {
    chatSocket.current.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };
    props.onHide()
    pc?.close();



  }

  const videoCallHandlerB = async () => {

      await navigator.mediaDevices.getUserMedia({ audio: true, video: true })
      .then((stream) => {

          setTimeout(()=>{
          localRef.current.srcObject = stream;
          

          stream.getTracks().forEach((track) => {
            pc.addTrack(track, stream)
          
          });

          pc.onicecandidate = e => {

            console.log("ICE CANDIDATE B", e)


      if ((e.candidate) && (e.candidate.candidate !== '')) {
        chatSocket.current.send(JSON.stringify({ type:'ice-candidate', candidate:e.candidate}));
      }
      
    };

    pc.ontrack = e => {
      console.log("REMOTE VIDEO", e)

          pc.ontrack = (e) => (remoteRef.current.srcObject = e.streams[0]);

      
    };




             


          }, 40)

        }).catch((error)=>{

          console.log("ERROR B PARTY", error)

        })
      }        



const videoCallHandler = async () => {

      await navigator.mediaDevices.getUserMedia({ audio: true, video: true })
      .then( (stream) => {

          setTimeout(async ()=>{
          localRef.current.srcObject = stream;
          
          console.log(localRef)

          stream.getTracks().forEach((track) => pc.addTrack(track, stream));


     pc.ontrack = e => {
      console.log("REMOTE VIDEO", e)

           pc.ontrack = (e) => (remoteRef.current.srcObject = e.streams[0]);

      
     };
     
    pc.onicecandidate = (e) => {
      if (e.candidate) {
        chatSocket.current.send(JSON.stringify({ type: "ice-candidate", candidate: e.candidate }));
      }
    };

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      chatSocket.current.send(JSON.stringify({ type: "offer", sdp: pc.localDescription }));

    })


  })
}

  const sendOffer = async () => {

      await navigator.mediaDevices.getUserMedia({ audio: true, video: true })
         .then(async (stream) => {

          localRef.current.srcObject = stream;
          
          console.log(localRef)

          stream.getTracks().forEach(async (track) => await pcRef.current.addTrack(track, stream));


         }).catch((err)=>{
    console.log(err)
  });
  }



  const startCall = async () => {
    console.log("CALLING...........")
    await callControllerRef.current.startCall();

    localRef.current.srcObject = callControllerRef.current.attachLocalMedia()


  }

  const acceptCall = async () => {
  
    if (callControllerRef.current?.remoteStream) {
    remoteRef.current.srcObject = callControllerRef.current.remoteStream;
  }

  await callControllerRef.current.acceptCall();



}  



  const callAcceptHandler = () =>{
    setAccepted(true)

    chatSocket.current.send(
      JSON.stringify({
        type: 'accept-pre-offer',
        payload: "this is accept pre-offer message",
        senderId: userInfo?.id,
        receiverId: props.callie_profile?.id
      })
    );
    
    setTimeout(()=>{

          props.call_accept_action();


    }, 300)
  }

  const callRejectHandler = () => {

      chatSocket.current.send(
      JSON.stringify({
        type: 'reject-offer',
        payload: "this is reject offer message",
        senderId: userInfo?.id,
        receiverId: props.callie_profile?.id
      })
    );

    setTimeout(()=>{
      chatSocket.current.onclose = () => {
      console.log("❌ WebSocket disconnected");
    };

      props.onHide();
    }, 2000)



  }

  const connect_ws = async () => {

  const cc = callControllerRef.current;

  if (cc?.localStream) {
    localRef.current.srcObject = cc.localStream;
  }

    chatSocket.current.onmessage = async (e) => {
          console.log("===?", e.data)

          const { type, payload, senderId } = JSON.parse(e.data);
          setSenderId(senderId)
          setCalling(true)
          let t = JSON.parse(e.data)        

        if (cc.current?.localStream) {
    localRef.current.srcObject = cc.current?.localStream;
  }

    switch(type) {
        case "pre-offer":
          console.log("pre-offer", payload, t, senderId, userInfo.id)

         break;
        case "accept-pre-offer":
          console.log("accept-pre-offer", payload, t, senderId, userInfo.id)
          setCalling(true)

         break;
        case "offer":
         console.log("videoCall===>payload", payload, t)
        //  await pc.setRemoteDescription(new RTCSessionDescription(t));
        //  const answer = await pc.createAnswer();
        //  await pc.setLocalDescription(answer);
        //  chatSocket.current.send(JSON.stringify({ message: { type: "answer", sdp: answer }}));
  
         //await cc.current?.receiveOffer(payload);
         break;

        case "answer":
          console.log(t)     
          // await pc.setRemoteDescription(new RTCSessionDescription(t.sdp));
          // setShowVideo(true)

           break;
        case "ice-candidate":
            console.log(t)     
            //cc.current?.addIceCandidate(payload)
            //pc.addIceCandidate(t.candidate);

            break;
        


    }

    if (t.type==="offer"){

      console.log("videoCall===>payload", payload, t, pc.signalingState)
      await pc.setRemoteDescription(new RTCSessionDescription(t.sdp));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      chatSocket.current.send(JSON.stringify({ type: "answer", sdp: answer }));
            setShowVideo(true)



    }

    else if (t.type==="answer"){
      console.log("videoCall===>payload, answer", payload, t)

      await pc.setRemoteDescription(new RTCSessionDescription(t.sdp));

    }
    
    else if (t.type==="ice-candidate"){

      pc.addIceCandidate(t.candidate);


    }



    }


  }

  const startScreenShare = async () => {
    try {
      // Capture screen
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true
      });

      // Show local preview
      localRef.current.srcObject = stream;

      // Create peer connection

      // Add tracks to peer connection
      stream.getTracks().forEach(track => pc.addTrack(track, stream));

      // Handle remote stream
      pc.ontrack = event => {
        remoteRef.current.srcObject = event.streams[0];
      };

      // Create offer
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      // Normally you'd send `offer` to signaling server here
      console.log("Offer SDP:", offer.sdp);

     
    pc.onicecandidate = (e) => {
      if (e.candidate) {
        chatSocket.current.send(JSON.stringify({ type: "ice-candidate", candidate: e.candidate }));
      }
    };



    } catch (err) {
      console.error("Error sharing screen:", err);
    }
  };


  useEffect(()=> {

    console.log("===>", props, localRef, remoteRef, props.localvideo, props.remotevideo )

    if (!props.room_name || !userInfo?.access) return;
    
        const wsUrl = `ws://127.0.0.1:8001/ws/videoCall/${props.room_name}/?token=${userInfo.access}`;
    
        if ((!callControllerRef.current) && (props.room_name))  {
            
        const wsUrl = `ws://127.0.0.1:8001/ws/videoCall/${props.room_name}/?token=${userInfo.access}`;

        chatSocket.current = new WebSocket(wsUrl);

    
   
        callControllerRef.current = new CallController(chatSocket.current);
    
          
        }
    

    if (props.incoming==="true"){
        console.log("call received !", userInfo.id, props.localvideo, props.remotevideo)


    }

    if (props.call_accepted==="accepted"){
      if (props.caller &&  props.callie) {
              console.log("RECEIVER", userInfo.id, senderId, receiverId)
            setTimeout( ()=>{
                            
                   videoCallHandlerB();

            }, 200)


             
      }
      else {

            console.log("CALLER", userInfo.id, senderId, receiverId)
            videoCallHandler();

      }

      //acceptCall();

    }
    else {
      console.log("HELLO")



      //startCall();

    }

    if (callControllerRef.current?.localStream) {
    localRef.current.srcObject = callControllerRef.current.localStream;
  }

  connect_ws();


  if (remoteRef.current) {

    if (remoteRef.current.textTracks && remoteRef.current.textTracks.length > 0) {
        const track = remoteRef.current.textTracks[0];
        track.mode = "showing"; // example: show subtitles
      }



    console.log("VIDEO REMOTE FEED", remoteRef)
  }

    if (localRef.current) {

    console.log("LOCAL VIDEO FEED", localRef)

    if (localRef.current.textTracks && localRef.current.textTracks.length > 0) {
        const track = localRef.current.textTracks[0];
        track.mode = "showing"; // example: show subtitles
      }

  }







  }, [props.incoming, props.caller, props.callie, senderId, receiverId, calling, props.call_accepted, showVideo])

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
            {(props.caller &&  props.callie)?(
              <div>
                CALLIE!!!!{userInfo.id}
                            <Row>
              <Col>
              <Row>
                <Col md={5}>
                <div>
                {showVideo?(
                  <div>
                                    <video ref={localRef} autoPlay playsInline style={{width:100}} type="video/mp4" />

                <video ref={localRef} autoPlay playsInline controls>
  <source src={localRef} type="video/mp4" />


</video>

                  </div>  

                ):[]}  

          <h2>CALLER</h2>

                
                

               </div>


                
                
                </Col>
                <Col md={5}>
                
                {showVideo?(
                <div>

                <video ref={remoteRef} src={remoteRef} autoPlay playsInline style={{width:100}} type="video/mp4" />

                <video ref={remoteRef} src={remoteRef} autoPlay playsInline controls>
  <source src={remoteRef.current} type="video/mp4" />
</video>

                <h2>RECEIVER</h2>
                </div>
                ):[]}
                
                
                </Col>


              </Row>
              
              
              </Col>
            </Row>

              </div>  

            ):(
              <div>
                CALLER!!!!!!!!!!!!!!!{userInfo.id}


                            <Row>
              <Col>
              <Row>
                <Col md={5}>

                <div>

                <video ref={localRef} src={localRef} autoPlay playsInline style={{width:100}} />

                <video ref={localRef} autoPlay playsInline controls>
  <source src={localRef} type="video/mp4" />
</video>
                
                   1
               
                </div>

                
                
                </Col>
                <Col md={5}>

                <div>

                <video ref={remoteRef} src={remoteRef} autoPlay playsInline style={{width:100}} type="video/mp4" />

                <video ref={remoteRef} src={remoteRef} autoPlay playsInline controls>
  <source src={remoteRef.current} type="video/mp4" />
</video>



                2

                
                </div>

                
                
                </Col>


              </Row>
              
              
              </Col>
            </Row>

               </div> 
            )}    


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

                                <Button onClick={startScreenShare} >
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