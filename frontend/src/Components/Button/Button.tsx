import React, {Component} from "react";
import "./Button.css";

type ButtonType = 'hi' | 'lo';

type ButtonProps = {
  label: string;
  type?: ButtonType;
  disabled?: boolean;
  style?: React.CSSProperties;
  // eslint-disable-next-line no-undef
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export class Button extends Component<ButtonProps> {
  render() {
    return <button style={this.props.style}
                   disabled={this.props.disabled}
                   className={`${this.props.type || ''}`}
                   onClick={this.props.onClick || undefined}
    >{this.props.label}</button>;
  }
}
