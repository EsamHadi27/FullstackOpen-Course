const Hello = (props) => {
  console.log(props);
  return (
    <div>
      <p>
        Hello {props.name}, you are {props.age} years old
      </p>
    </div>
  );
};
const Footer = () => {
  return (
    <div>
      greeting app created by <a href="https://github.com/mluukkai">mluukkai</a>
    </div>
  );
};

const App = () => {
  const name = "AHMED";
  const age = 26;
  return (
    <div>
      <h1>Greetings</h1>

      <Hello name="ESAM" age={27} />
      <Hello name="Ali" age={22} />
      <Hello name={name} age={age} />
      <Footer />
    </div>
  );
};

export default App;
