function One() {
  return <p>First Component</p>;
}
function Two() {
  return <p>Second Component</p>;
}
function Three() {
  return <p>Third Component</p>;
}

function Task3() {
  return (
    <div>
      <One />
      <Two />
      <Three />
    </div>
  );
}

export default Task3;