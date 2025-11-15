import React, { useState, useEffect } from "react";
import "./EmployeeForm.css";

const EmployeeForm = ({ fetchEmployees, editingEmployee, setEditingEmployee }) => {
  const [empId, setEmpId] = useState("");
  const [empName, setEmpName] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [salary, setSalary] = useState("");

  // Populate form when editing
  useEffect(() => {
    if (editingEmployee) {
      setEmpId(editingEmployee.empId);
      setEmpName(editingEmployee.empName);
      setDepartment(editingEmployee.department);
      setDesignation(editingEmployee.designation);
      setEmail(editingEmployee.email);
      setPhone(editingEmployee.phone);
      setSalary(editingEmployee.salary);
    } else {
      setEmpId("");
      setEmpName("");
      setDepartment("");
      setDesignation("");
      setEmail("");
      setPhone("");
      setSalary("");
    }
  }, [editingEmployee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const employee = {
      empName,
      department,
      designation,
      email,
      phone,
      salary,
    };

    try {
      if (editingEmployee) {
        // Include empId for update
        await fetch(`http://localhost:8080/employees/${empId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ empId, ...employee }),
        });
      } else {
        // Add new employee without empId
        await fetch(`http://localhost:8080/employees`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(employee),
        });
      }

      fetchEmployees();         // Refresh list in parent
      setEditingEmployee(null); // Reset form
    } catch (error) {
      console.error("Error saving employee:", error);
    }
  };

  return (
    <div className="employee-form-container">
      <h2>{editingEmployee ? "Edit Employee" : "Add Employee"}</h2>
      <form onSubmit={handleSubmit}>
        {editingEmployee && (
          <input
            type="number"
            placeholder="Employee ID"
            value={empId}
            disabled
          />
        )}

        <input
          type="text"
          placeholder="Employee Name"
          value={empName}
          onChange={(e) => setEmpName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Designation"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.01"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          required
        />

        <button type="submit">
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
