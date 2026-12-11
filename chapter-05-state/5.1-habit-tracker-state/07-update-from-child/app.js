// Side example: the parent owns the state; the children only display it and report clicks.
const GlassCount = (props) => (
  <h2>{props.glasses} of 8 glasses today</h2>
);

const AddGlassButton = (props) => (
  <button onClick={props.onAdd}>+ 1 glass</button>
);

class WaterLog extends React.Component {
  state = { glasses: 0 };

  handleAdd = () => {
    this.setState(prevState => ({ glasses: prevState.glasses + 1 }));
  };

  render() {
    return (
      <div className="demo">
        <GlassCount glasses={this.state.glasses} />
        <AddGlassButton onAdd={this.handleAdd} />
      </div>
    );
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(<WaterLog />);
