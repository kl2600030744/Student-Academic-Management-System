function Welcome(props) {
  return (
    <div>
      <h1>Welcome, {props.name}!</h1>
      <h3>Course: {props.course}</h3>
    </div>
  );
}

export default Welcome;