import React, { Component } from "react";
import Profile from "./Profile";
import Counter from "./Counter";

class App extends Component {
  state = {
    showsProfile: true,
  };

  toggleProfile = () => {
    this.setState((prevState) => ({
      showsProfile: !prevState.showsProfile,
    }));
  };

  render() {
    const person = {
      fullName: "Arya Stark",
      bio: "A skilled warrior from House Stark.",
      imgSrc:
        "https://upload.wikimedia.org/wikipedia/en/3/39/Arya_Stark-Maisie_Williams.jpg",
      profession: "Assassin",
    };

    return (
      <div style={{ textAlign: "center" }}>
        <h1>React App with Multiple Components</h1>

        <button onClick={this.toggleProfile}>
          {this.state.showsProfile ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.showsProfile && <Profile {...person} />}

        <Counter />
      </div>
    );
  }
}

export default App;
