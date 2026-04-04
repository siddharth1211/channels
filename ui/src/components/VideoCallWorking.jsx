import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Modal, Container, Row, Col, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';

const VideoCall = (props) => {
  const { userInfo } = useSelector((state) => state.userLogin);
  const { userData } = useSelector((state) => state.userProfile);

  const [isCalling, setIsCalling] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [senderId, setSenderId] = useState(false)
  const [receiverId, setReceiverId] = useState(false)
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const pcRef = useRef(null);
  const socketRef = useRef(null);
  const localStreamRef = useRef(null);
  const [caller, setCaller] = useState("")
  const [callie, setCallie] = useState("")


  const iceServers = {
    iceServers: [
      { urls: ['stun:stun1.l.google.com:19302', 'stun:stun2.l.google.com:19302'] },
      // Add TURN server here when ready:
      // { urls: 'turn:your-turn-server.com:3478', username: '...', credential: '...' }
    ],
  };

  // Create or get PeerConnection
  const getPeerConnection = useCallback(() => {
    if (!pcRef.current) {
      const pc = new RTCPeerConnection(iceServers);
      pcRef.current = pc;

      pc.onicecandidate = (event) => {
        if (event.candidate && socketRef.current?.readyState === WebSocket.OPEN) {
          socketRef.current.send(
            JSON.stringify({
              type: 'ice-candidate',
              candidate: event.candidate,
            })
          );
        }
      };

      pc.ontrack = (event) => {
        console.log('Remote track received', event);
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
        setShowVideo(true);
        setIsConnected(true);
      };

      pc.onconnectionstatechange = () => {
        console.log('Connection state:', pc.connectionState);
        if (pc.connectionState === 'connected') {
          setIsConnected(true);
        }
      };
    }
    return pcRef.current;
  }, []);

  // Get user media
  const getLocalMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true,
      });

      localStreamRef.current = stream;

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Add tracks to peer connection
      const pc = getPeerConnection();
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      return stream;
    } catch (err) {
      console.error('Error accessing media devices:', err);
      alert('Could not access camera/microphone. Please check permissions.');
      return null;
    }
  };

  // WebSocket setup
  const setupWebSocket = useCallback(() => {
    if (!props.room_name || !userInfo?.access || socketRef.current) return;

    const wsUrl = `ws://127.0.0.1:8001/ws/videoCall/${props.room_name}/?token=${userInfo.access}`;
    const chatSocket = new WebSocket(wsUrl);
    socketRef.current = chatSocket;

    chatSocket.onopen = () => console.log('WebSocket connected for video call');

    chatSocket.onmessage = async (e) => {
      const data = JSON.parse(e.data);
      console.log('Received signaling message:', data);

      const pc = getPeerConnection();

      switch (data.type) {
        case 'offer':
          await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          chatSocket.send(JSON.stringify({ type: 'answer', sdp: pc.localDescription }));
          setShowVideo(true);
          break;

        case 'answer':
          await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
          break;

        case 'ice-candidate':
          if (data.candidate) {
            try {
              await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
            } catch (err) {
              console.error('Error adding ICE candidate:', err);
            }
          }
          break;

        case 'pre-offer':
          console.log("PRE OFFER MESSAGE", data)

          setCaller(data.senderId)
          setCallie(data.receiverId)
          break;
        case 'accept-pre-offer':
          // Handle your pre-offer logic here
          setIsCalling(true);
          
          break;

        default:
          console.log('Unknown message type:', data.type);
      }
    };

    chatSocket.onclose = () => {
      console.log('WebSocket closed');
      socketRef.current = null;
    };

    chatSocket.onerror = (err) => console.error('WebSocket error:', err);
  }, []);

  // Initiate call (caller side)
  const startOutgoingCall = async () => {
    const stream = await getLocalMedia();
    if (!stream) return;

    setIsCalling(true);

    const pc = getPeerConnection();
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({ type: 'offer', sdp: pc.localDescription })
      );
    }
  };

  // Accept incoming call (callee side)
  const acceptIncomingCall = async () => {

    props.call_accept_action();

    const stream = await getLocalMedia();
    if (!stream) return;

    // Your backend "accept-pre-offer" logic
    if (socketRef.current) {
      socketRef.current.send(
        JSON.stringify({
          type: 'accept-pre-offer',
          senderId: callie,
          receiverId: caller,
        })
      );
    }

    



  };

  const rejectCall = () => {
    if (socketRef.current) {
      socketRef.current.send(
        JSON.stringify({
          type: 'reject-offer',
          senderId: userInfo?.id,
          receiverId: props.callie_profile?.id,
        })
      );
    }
    closeCall();
  };

  const closeCall = () => {
    // Stop all tracks
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
    }

    // Close peer connection
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }

    // Close socket
    if (socketRef.current) {
      socketRef.current.close();
      socketRef.current = null;
    }

    // Reset states
    setIsCalling(false);
    setIsConnected(false);
    setShowVideo(false);
    setCaller("")
    setCallie("")
    props.onHide();
  };

  // Toggle mute / video
  const toggleMute = () => {
    if (localStreamRef.current) {
      const audioTrack = localStreamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsMuted(!audioTrack.enabled);
      }
    }
  };

  const toggleVideo = () => {
    if (localStreamRef.current) {
      const videoTrack = localStreamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoOff(!videoTrack.enabled);
      }
    }
  };

  // Main setup effect
  useEffect(() => {
    setupWebSocket();

    // Trigger call flow based on props
    if (props.call_accepted === 'accepted') {
      if (props.caller && props.callie) {
        // Callee side
        acceptIncomingCall();
      } else {
        // Caller side
        startOutgoingCall();
      }
    }

    // return () => {
    //   // Cleanup on unmount
    //   closeCall();
    // };
  }, [props.call_accepted, caller, callie, setupWebSocket, props.caller, props.callie]);

  return (
    <Modal {...props} fullscreen scrollable centered>
      <Modal.Header closeButton onClick={closeCall}>
        <Modal.Title>Video Call</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {props.call_accepted === 'accepted' ? (
          <div className="text-center">
            <Row>
              <Col md={6}>
                <h5>You (Local)</h5>
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{ width: '100%', maxHeight: '400px', background: '#000' }}
                />
              </Col>
              <Col md={6}>
                <h5>Remote</h5>
                <video
                  ref={remoteVideoRef}
                  autoPlay
                  playsInline
                  style={{ width: '100%', maxHeight: '400px', background: '#000' }}
                />
              </Col>
            </Row>

            {isConnected && <p className="mt-3 text-success">✅ Connected</p>}
          </div>
        ) : (
          <div className="text-center py-5">
            {/* Incoming / Outgoing call UI */}
            {props.caller && props.callie ? (
              <div>
                <h4>Incoming call from {props.callie_profile?.username}</h4>
                <img
                  src={`http://127.0.0.1:8001${props.callie_profile?.user_image}`}
                  alt="caller"
                  style={{ borderRadius: '50%', width: '150px', height: '150px' }}
                />
                <div className="mt-4">
                  <Button variant="success" size="lg" onClick={acceptIncomingCall} className="me-3">
                    Accept
                  </Button>
                  <Button variant="danger" size="lg" onClick={rejectCall}>
                    Reject
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <h4>Calling {props.callie_profile?.username}...</h4>
                <img
                  src={`http://127.0.0.1:8001${props.callie_profile?.user_image}`}
                  alt="callee"
                  style={{ borderRadius: '50%', width: '150px', height: '150px' }}
                />
              </div>
            )}
          </div>
        )}
      </Modal.Body>

      {props.call_accepted === 'accepted' && (
        <Modal.Footer>
          <Button variant={isMuted ? 'warning' : 'secondary'} onClick={toggleMute}>
            {isMuted ? 'Unmute' : 'Mute'}
          </Button>
          <Button variant={isVideoOff ? 'warning' : 'secondary'} onClick={toggleVideo}>
            {isVideoOff ? 'Turn Camera On' : 'Turn Camera Off'}
          </Button>
          <Button variant="danger" onClick={closeCall}>
            End Call
          </Button>
        </Modal.Footer>
      )}
    </Modal>
  );
};

export default VideoCall;