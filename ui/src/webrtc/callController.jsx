// src/webrtc/CallController.js
export default class CallController {
  pc = null;
  socket = null;
  pendingCandidates = [];
  localStream = null;
  flag = false;
  remoteStream = new MediaStream();
  role = null; // "caller" | "callee"

  constructor(socket) {
    this.socket = socket;
  }

  createPeerConnection() {
    if (this.pc) return;

    this.pc = new RTCPeerConnection({
      iceServers: [
        { urls: "stun:stun.l.google.com:19302" },
        { urls: "turn:turn.example.com:3478", username: "turnuser", credential: "turnpass" },

        // TURN here
      ],
    });

    this.pc.onicecandidate = e => {

      if (e.candidate) {
        this.send("ice-candidate", e.candidate);
      }
    };

    this.pc.oniceconnectionstatechange = e => {
            console.log("00000000000000&&&&&&&&&&&&&&&&&&&&&&&&&&&8888888888888888", this.pc.connectionState)
            if (this.pc.connectionState === 'connected'){
              
                           console.log("00000000000000&&&&&&&&&&&&&&&&&&&&&&&&&&&8888888888888888", this.pc.connectionState)

            }


    }

    this.pc.ontrack = e => {
      this.remoteStream.addTrack(e.track);
    };

    this.pc.onsignalingstatechange = () => {
      console.log("signaling:", this.pc.signalingState);
    };
  }

  

  send(type, payload) {
    let sender = localStorage.getItem("userInfo")?JSON.parse(localStorage.getItem("userInfo")):{}
    let senderId = sender.id
    this.socket.send(JSON.stringify({ type, payload, senderId }));
  }

  async attachLocalMedia() {
    this.localStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: true,
    });

    this.localStream.getTracks().forEach(track =>
      this.pc.addTrack(track, this.localStream)
    );

    return this.localStream;
  }

  /* ---------------- CALLER ---------------- */

  async startCall() {
    this.role = "caller";
    this.createPeerConnection();
    await this.attachLocalMedia();

    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);

    this.send("offer", offer);
  }

  


  async receiveAnswer(answer) {

  if (this.pc.signalingState !== "have-local-offer") {
    console.warn(
      "Ignoring answer, signalingState:",
      this.pc.signalingState
    );
    return;
  }  

 
  try {

  if (this.pc.signalingState==="have-local-offer"){ 

  await this.pc.setRemoteDescription(
    new RTCSessionDescription(answer)
  );
}
   this.flushCandidates();


  }
  catch(error){

    console.log("ERRORRRRRRRRRR in SETTING DESCRIPTION", error)

  }

  

}


  /* ---------------- CALLEE ---------------- */

  async receiveOffer(offer) {
    this.role = "callee";
    if (this.flag === false){

    this.createPeerConnection();


    await this.pc.setRemoteDescription(offer);

    this.flag = true

    console.log("OFFER CREATED MACHINE 1 and SET LOCAL DESCRIPTION", offer)
        this.flushCandidates();


    }
    
  }

  async acceptCall() {
    try {
    await this.attachLocalMedia();
    console.log("ANSWER CREATED MACHINE 1 and SET LOCAL DESCRIPTION", this.pc.signalingState)
    const answer = await this.pc.createAnswer();
    await this.pc.setLocalDescription(answer);
    this.flushCandidates();


    this.send("answer", answer);


    }
    catch(err){
      console.log(err)

    }
  }

  /* ---------------- ICE ---------------- */

  addIceCandidate(candidate) {
    if (this.pc?.remoteDescription) {
      try{
      this.pc.addIceCandidate(candidate);
      console.log("ICE CANDIDATE CODE ==============>", candidate)

      }
      catch(err){
        console.log(err)

      }
    } else {
      this.pendingCandidates.push(candidate);
    }
  }

  flushCandidates() {
    this.pendingCandidates.forEach(c => this.pc.addIceCandidate(c));
    this.pendingCandidates = [];
  }

  /* ---------------- END ---------------- */

  endCall() {
    this.pc?.close();
    this.pc = null;
    this.role = null;
    this.pendingCandidates = [];
  }
}
