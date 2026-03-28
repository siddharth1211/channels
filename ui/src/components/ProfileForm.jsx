import React, { useState, useEffect } from 'react'
import { Row, Col, Container, Modal, Card, Form, Button } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'
import { userProfileUpdateAction } from '../redux'

const ProfileForm = (props) => {

  console.log(props) 

  const dispatch = useDispatch()
  const { userData } = useSelector(state=>state.userProfile)  
  const [isHover, setIsHover] = useState(false)

  const [username, setUsername] = useState(userData.username) 
  const [email, setEmail] = useState(userData.email)
  const [userAddress, setUserAddress] = useState(userData.user_address)
  const [zipCode, setZipCode] = useState(userData.user_zipcode)
  const [contact, setContact] = useState(userData.user_contact)
  const [userImage, setUserImage] = useState(userData.user_image)
  const [previewImage, setPreviewImage] = useState(userData.user_image?userData.user_image:null)
  const [imgUpdate, setImgUpdate] = useState(false)
  const formData = new FormData() 

  useEffect(()=>{

    if (username !== userData.username){
        formData.append("username", username)
    }

    if (email !== userData.email){
        formData.append("email", email)
    }

    if (userAddress !== userData.user_address){
        formData.append("user_address", userAddress)
    }

    if (zipCode !== userData.user_zipcode){
        formData.append("user_zipcode", zipCode)
    }

    if (userImage !== userData.user_image){
        formData.append("user_image", userImage)
    }


 }, [username, email, userAddress, zipCode, userImage])
  
  const updateHandler = (e) => {
    e.preventDefault();
    console.log(formData, previewImage, userImage)
    if (Array.from(formData.keys()).length === 0) {
        alert("please update the data before clicking on save button!...")
    }
    else{

            dispatch(userProfileUpdateAction(formData))

                setTimeout(()=>{

        props.onHide();

    }, 5000)



    }




    
  }

  const imgChangeHandler = (e) => {
    e.preventDefault();
    setImgUpdate(true)
    setPreviewImage(URL.createObjectURL(e.target.files[0]))
    setUserImage(e.target.files[0])
  }


  const closeHandler = (e) => {
    e.preventDefault();
    props.onHide();
  }  
  return (
    <div>
        <Modal {...props} size='lg'>
         <Form onSubmit={updateHandler}>
            <Modal.Header onClick={closeHandler} closeButton>
                <Modal.Title>
                    <h4>USER PROFILE FORM</h4>
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form.Group className="mb-3" controlId='usernameTextInput'>

                    <Form.Label>USERNAME</Form.Label>
                    <Form.Control
                    type='text'
                    value={username}
                    onChange={e=>setUsername(e.target.value)}
                    />    
                </Form.Group>
                <br></br> 
                <Form.Group className="mb-3" controlId='userEmailInput'>

                    <Form.Label>EMAIL</Form.Label>
                    <Form.Control
                    type='email'
                    value={email}
                    onChange={e=>setEmail(e.target.value)}
                    />    
                </Form.Group>
                <br></br>

                <Form.Group className="mb-3" controlId='userAddressTextInput'>

                    <Form.Label>USER ADDRESS</Form.Label>
                    <Form.Control
                    type='text'
                    value={userAddress}
                    onChange={e=>setUserAddress(e.target.value)}
                    />    
                </Form.Group>
                <br></br>
                <Form.Group className="mb-3" controlId='userZipCodeTextInput'>

                    <Form.Label>ZIP CODE</Form.Label>
                    <Form.Control
                    type='text'
                    value={zipCode}
                    onChange={e=>setZipCode(e.target.value)}
                    />    
                </Form.Group>
                <br></br>


                <Form.Group className="mb-3" controlId='userImageInput'>

                    <Form.Label>USER IMAGE</Form.Label>

                    <img alt="preview image" src={`http://127.0.0.1:8001` + previewImage} width="357" height="197" />
                    <input
                    type='file'
                    accept="image/*"
                    placeholder='update image' 
                    src={'http://127.0.0.1:8001' + userData.user_image}
                    onChange={imgChangeHandler}
                    
                    />    
                </Form.Group>
               <br></br> 
















            </Modal.Body>
        <Modal.Footer>

            <Button variant='primary' type='submit'>SAVE</Button>
        

        </Modal.Footer>

         </Form>

        </Modal>

    </div>
  )
}

export default ProfileForm