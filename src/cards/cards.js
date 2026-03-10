import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cards.css";

function Cards() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Use environment-aware API URL
    const API_URL = process.env.REACT_APP_API_URL || '/api';
    fetch(`${API_URL}/courses`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "fetch failed");
        setLoading(false);
      });
  }, []);

  

  if (loading) {
    return <div className="cards-container">Loading courses...</div>;
  }

  if (error) {
    return <div className="cards-container">Error loading courses: {error}</div>;
  }

  return (
    <div className="cards-container" style={{ padding: '20px', display: 'block' }}>
      <h2 style={{ color: 'blue' }}>Our Courses - Showing {courses.length} courses</h2>
      <div className="cards-grid">
        {courses.map((course) => (
          <div key={course.id} className="card" style={{ border: '3px solid blue', padding: '10px', margin: '10px', minWidth: '200px' }} onClick={() => navigate('/CourseDetails', { state: { course } })}>
            {course.thumbnail && <img src={course.thumbnail} alt={course.courseName} className="card-thumbnail" />}
            <h3 className="course-name">{course.courseName}</h3>
            <p className="trainer">Trainer: {course.trainer}</p>
            <p className="price">Price: {course.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cards;

