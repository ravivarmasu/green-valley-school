
import { useState } from "react";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Card from "../components/Card";

function ComponentPractice() {
  const [message, setMessage] = useState("Click a button!");

  return (
    <div style={{ padding: "30px" }}>
      <h1>React Component Practice</h1>

      {/* REUSABLE BUTTONS */}
      <h2>Reusable Buttons</h2>

      <Button
        text="Green Button"
        color="green"
        onClick={() => setMessage("Green button clicked!")}
      />

      <Button
        text="Blue Button"
        color="blue"
        onClick={() => setMessage("Blue button clicked!")}
      />

      <h3>{message}</h3>

      <hr />

      {/* REUSABLE BADGES */}
      <h2>Reusable Badges</h2>

      <Badge title="Active" color="green" />
      <Badge title="Pending" color="orange" />
      <Badge title="Inactive" color="red" />

      <hr />

      {/* CHILDREN PROPS */}
      <h2>Children Props Practice</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >
        <Card title="Student Details">
          <p>Name: Student One</p>
          <p>Class: 10th Standard</p>
          <p>Attendance: 95%</p>
        </Card>

        <Card title="Teacher Details">
          <p>Name: Teacher One</p>
          <p>Subject: Mathematics</p>
          <p>Experience: 8 Years</p>
        </Card>

        <Card title="Department Details">
          <p>Department: Computer Science</p>
          <p>Total Students: 120</p>
        </Card>
      </div>
    </div>
  );
}

export default ComponentPractice;
