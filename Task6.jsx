import React from "react";

class A extends React.Component {
  render() {
    return <p>Class Component A</p>;
  }
}

class B extends React.Component {
  render() {
    return <p>Class Component B</p>;
  }
}

function Task6() {
  return (
    <div>
      <A />
      <B />
    </div>
  );
}

export default Task6;