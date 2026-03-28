import React, { useState, useRef, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { createRoomAction, fetchActiveUsersAction } from '../redux';
import ChatPopup from './ChatPopup';
import { Link } from 'react-router-dom';

const UserGrid = () => {
  const dispatch = useDispatch();
  const { activeUsers } = useSelector(state => state.activeUserData);
  const activeSessions = useRef([]);   // background storage

  const { msgList } = useSelector(state=>state.msgData)
  
  const { userInfo } = useSelector(state => state.userLogin);
  const { room_name } = useSelector(state => state.createRoom);

  const [showChat, setShowChat] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // 👇 This state is what drives the UI
  const [usersForRender, setUsersForRender] = useState([]);

  useEffect(() => {
    // keep ref updated
    activeSessions.current = activeUsers;

    // also update state so UI re-renders
    setUsersForRender([...activeUsers]);

    const interval = setInterval(() => {
      dispatch(fetchActiveUsersAction());
    }, 30000);

    return () => clearInterval(interval);
  }, [activeUsers, dispatch]);

  const roomHandler = (user) => {
    dispatch(createRoomAction(userInfo.id, user.user_profile));
    setSelectedUser(user);
    setShowChat(true);
  };

  const handleClose = () => {
    setShowChat(false);
    setSelectedUser(null);
  };

  return (
    <div>
      <Container>
        <Row>
          <Col>
            <Card style={{ width: '22rem', height: '90rem' }}>
              <Card.Header>
                <h4 className="text-center">ONLINE USERS</h4>
              </Card.Header>
              <Card.Body>
                <Row className="justify-content-md-center">
                  <Col>
                    {usersForRender.map((user, index) => (
                      <div key={index} style={{ paddingBottom: '40px' }}>
                        <Row>
                          <Col md={3}>
                            <img
                              src={'http://127.0.0.1:8001' + user.user_image}
                              height="40px"
                              width="60px"
                              style={{ borderRadius: '50%' }}
                              alt={user.username}
                            />
                          </Col>
                          <Col md={3}>
                            <p>{user.username}</p>
                          </Col>
                          <Col md={3}>
                            <Link onClick={() => roomHandler(user)}>
                              <i className="fas fa-message" style={{ fontSize: '1.3rem' }}></i>
                            </Link>
                          </Col>
                          <Col md={3}>
                            <i className="fas fa-phone" style={{ fontSize: '1.3rem' }}></i>
                          </Col>
                        </Row>
                      </div>
                    ))}
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {selectedUser && (
        <ChatPopup
          show={showChat}
          onHide={handleClose}
          room_name={room_name}
          profile={selectedUser}
          old_messages={msgList}
        />
      )}
    </div>
  );
};

export default UserGrid;