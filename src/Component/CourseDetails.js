import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import VideoLearningPage from "./VideoLearningPage";

function CourseDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const course = location.state?.course;
  
  if (!course) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>No course selected</h2>
        <button onClick={() => navigate('/')}>Back to Courses</button>
      </div>
    );
  }

  return (
    <>
      <NavBar />
      <div style={{ padding: '20px' }}>
        <button 
          onClick={() => navigate(-1)} 
          style={{ marginBottom: '20px', padding: '8px 16px', cursor: 'pointer' }}
        >
          ← Back
        </button>
        
        <div style={{ 
          border: '2px solid blue', 
          padding: '20px',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <h1 style={{ color: 'blue' }}>{course.courseName}</h1>
          
          <div style={{ marginTop: '20px' }}>
            <p><strong>Trainer:</strong> {course.trainer}</p>
            <p><strong>Price:</strong> {course.price}</p>
          </div>
          
          <button 
            onClick={() => navigate('/')}
            style={{ 
              marginTop: '20px', 
              padding: '10px 20px',
              backgroundColor: 'blue',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Back to All Courses
          </button>
        </div>
      </div>
      <VideoLearningPage course={course} />;
    </>
  );
}

export default CourseDetails;