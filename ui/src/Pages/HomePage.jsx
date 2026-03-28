import React, { useEffect, useState, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchActiveUsersAction } from '../redux';
import UserGrid from '../components/UserGrid';
//import './HomePage.css';

const HomePage = () => {
  const [showGrid, setShowGrid] = useState(false);
  const dispatch = useDispatch()
  const { activeUsers } = useSelector(state=>state.activeUserData)

  useEffect(()=>{



  }, [])

  return (
    <div>
      <h2 className="text-center">THIS IS HOME PAGE</h2>
      <main>
        <Container>
          <Row>
            <Col>
              <div style={{ height: "1000px" }}>
                <Row>
                  <Col md={10}>
                  
                  
                  </Col>
                  <Col md={2}>
                                            {showGrid?(
                <div>
                                <UserGrid />

                </div>

              ):[]}

                  
                  
                  </Col>
                </Row>




              </div>

            </Col>
          </Row>
        </Container>
      </main>

      <footer style={{ position: "fixed", bottom: 0, width: "100%", background: "#eee" }}>
        <Row>
          <Col md={11}>
          </Col>
          <Col md={1}>
            <button
              onClick={() => setShowGrid(!showGrid)}
              className="btn btn-primary"
            >
              Online Users
            </button>

          </Col>
        </Row>
      </footer>

      {showGrid && (
        <div
          id="users-grid"
          style={{
            position: "fixed",   // stays pinned while scrolling
            bottom: "50px",      // just above footer
            right: "20px",
            background: "white",
            border: "1px solid #ccc",
            padding: "10px",
            zIndex: 1000,
          }}
        >
          <p>Active Users Grid</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;