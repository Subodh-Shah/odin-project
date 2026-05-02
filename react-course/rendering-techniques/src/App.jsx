function ListItem(props) {
  return <li key={props.animal}>{props.animal}</li>;
}

function List(props) {
  return (
    <div>
      <h1>List of Animals</h1>
      {props.animals.map((animal) => {
        return <ListItem animal={animal} />;
      })}
    </div>
  );
}

function App() {
  const animals = ["dog", "cat", "cow", "buffalo"];
  return (
    <div>
      <List animals={animals} />
    </div>
  );
}

export default App;
