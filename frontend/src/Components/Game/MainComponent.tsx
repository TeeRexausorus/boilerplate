import {Component} from "react";
import "./MainComponent.css";

type Props = object;

type State = object;

export class MainComponent extends Component<Props, State> {
  componentDidMount() {
  }

  constructor(props: Props) {
    super(props);
    this.state = {};
  }

  render() {
    return (
      <div className="">
        {this.props.children}
      </div>);
  }
}
