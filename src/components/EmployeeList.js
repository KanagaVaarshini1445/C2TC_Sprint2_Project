import React from "react";
import "./EmployeeList.css";

const EmployeeList = ({ employees, fetchEmployees, setEditingEmployee }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/employees/${id}`, {
        method: "DELETE",
      });
      fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  return (
    <div className="employee-list-container">
      <h2>Employee Records</h2>

      {employees.length === 0 ? (
        <p className="no-employee">No employee records available.</p>
      ) : (
        <div className="employee-grid">
          {employees.map((emp) => (
            <div key={emp.empId} className="employee-card">
              <div className="employee-info">
                <h3>{emp.empName}</h3>

                <p><strong>ID:</strong> {emp.empId}</p>
                <p><strong>Department:</strong> {emp.department}</p>
                <p><strong>Designation:</strong> {emp.designation}</p>
                <p><strong>Email:</strong> {emp.email}</p>
                <p><strong>Phone:</strong> {emp.phone}</p>
                <p><strong>Salary:</strong> ₹{emp.salary}</p>
              </div>

              <div className="employee-buttons">
                <button className="edit-btn" onClick={() => setEditingEmployee(emp)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(emp.empId)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
