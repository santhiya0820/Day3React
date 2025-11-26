function Child() {
  return <p>This is Child Component</p>;
}

function Parent() {
  return (
    <div>
      <h3>This is Parent Component</h3>
      <Child />
    </div>
  );
}

export default Parent;