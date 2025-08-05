import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css'; // Link to external CSS

const Dashboard = () => {
  const [courses, setCourses] = useState([]);
  const [student, setStudent] = useState({ name: '', rollno: '' });

  useEffect(() => {
    axios.get('https://bgnuerp.online/api/get_my_courses')
      .then(res => {
        const data = res.data || [];
        setCourses(data);
        if (data.length > 0) {
          const first = data[0];
          setStudent({ name: first.student_name, rollno: first.rollno });
        }
      })
      .catch(() => setCourses([]));
  }, []);

  const pending = courses.filter(c => c.feedback_status === "0").length;
  const program = courses[0]?.program_name || "-";
  const shift = courses[0]?.shift_name || "-";

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 px-0 sidebar">
          <div className="text-center py-4">
            <img
              src={`https://ui-avatars.com/api/?name=${student.name}&background=random&color=fff`}
              className="rounded-circle mb-2"
              alt="Profile"
              width={80}
            />
            <h5>{student.name || "Loading..."}</h5>
            <p className="text-white-50 small">{student.rollno || "-"}</p>
          </div>
          <ul className="nav flex-column px-3">
            {[
              { icon: "tachometer-alt", label: "Dashboard" },
              { icon: "book", label: "Courses" },
              { icon: "calendar", label: "Schedule" },
              { icon: "chart-bar", label: "Grades" },
              { icon: "comments", label: "Feedback" },
              { icon: "cog", label: "Settings" },
            ].map((item, idx) => (
              <li className="nav-item" key={idx}>
                <a className="nav-link" href="#">
                  <i className={`fas fa-fw fa-${item.icon}`}></i> {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 px-4">
          <nav className="navbar navbar-expand navbar-dark my-3">
            <div className="container-fluid">
              <span className="navbar-brand">Student Dashboard</span>
              <button className="btn btn-outline-light btn-sm">
                <i className="fas fa-sync-alt"></i> Refresh
              </button>
            </div>
          </nav>

          {/* Info Cards */}
          <div className="row mb-4">
            {[
              { title: "Program", value: program, icon: "graduation-cap", color: "primary" },
              { title: "Current Courses", value: courses.length, icon: "book", color: "success" },
              { title: "Pending Feedback", value: pending, icon: "comments", color: "info" },
              { title: "Shift", value: shift, icon: "clock", color: "warning" },
            ].map((card, idx) => (
              <div className="col-xl-3 col-md-6 mb-4" key={idx}>
                <div className={`card border-left-${card.color} shadow h-100 py-2`}>
                  <div className="card-body">
                    <div className="row no-gutters align-items-center">
                      <div className="col mr-2">
                        <div className={`text-xs font-weight-bold text-${card.color} text-uppercase mb-1`}>
                          {card.title}
                        </div>
                        <div className="h5 mb-0 font-weight-bold text-gray-800">{card.value}</div>
                      </div>
                      <div className="col-auto">
                        <i className={`fas fa-${card.icon} fa-2x text-gray-300`}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Courses Section */}
          <div className="card shadow mb-4">
            <div className="card-header d-flex justify-content-between">
              <h6 className="m-0 font-weight-bold">My Courses</h6>
            </div>
            <div className="card-body">
              {courses.length === 0 ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" />
                  <p className="mt-2">Loading courses...</p>
                </div>
              ) : (
                <div className="row">
                  {courses.map((course, idx) => {
                    const isCompleted = course.feedback_status === "1";
                    return (
                      <div className="col-md-6 col-lg-4 mb-4" key={idx}>
                        <div className="card h-100">
                          <div className="card-header d-flex justify-content-between">
                            <div>
                              <h5 className="card-title mb-1">{course.course_name}</h5>
                              <span className="small">{course.course_code}</span>
                            </div>
                            <span className={`badge ${isCompleted ? 'bg-success' : 'bg-warning text-dark'}`}>
                              {isCompleted ? 'Completed' : 'Pending'}
                            </span>
                          </div>
                          <div className="card-body">
                            <p><strong>Faculty:</strong> {course.faculty_name}</p>
                            <div className="d-flex justify-content-between mt-3">
                              <button className="btn btn-sm btn-outline-primary">
                                <i className="fas fa-info-circle me-1"></i> Details
                              </button>
                              <button className={`btn btn-sm ${isCompleted ? 'btn-success disabled' : 'btn-warning'}`}>
                                {isCompleted ? (
                                  <><i className="fas fa-check me-1"></i> Submitted</>
                                ) : (
                                  <><i className="fas fa-pen me-1"></i> Give Feedback</>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
