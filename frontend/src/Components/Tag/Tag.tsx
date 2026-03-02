import {Component} from "react";
import "./Tag.css";

type TagProps = {
  value?: number;
  type?: "solde" | "bet" | "round" | "history";
  bet?: "hi" | "lo" | "eq" | "redraw" | "cashout";
  className?: string;
  style?: string;
};

export function valToEuroFormat(value: number | undefined) {
  value = parseFloat(value);
  return value?.toLocaleString('fr-FR', {style: 'currency', currency: 'EUR'});
}

function valToRateFormat(value: number | undefined) {
  value = parseFloat(value);
  return value?.toFixed(2);
}

function valToRoundFormat(value: number | undefined) {
  return value?.toLocaleString('fr-FR', {minimumIntegerDigits: 2, useGrouping: false});
}

export class Tag extends Component<TagProps> {
  render() {
    return (
      <div style={this.props.style} className={`${this.props.className || ''}`}>
        {
          this.props.type === "solde" &&
          <span className="tag solde">
            <span className="soldeLabel">Solde</span> <span>{valToEuroFormat(this.props.value)}</span>
          </span>
        }
        {
          this.props.type === "bet" &&
          <span className={`tag bet ${this.props.bet || ''}`}>
            {valToRateFormat(this.props.value)}X
          </span>
        }
        {
          this.props.type === "round" &&
          <span className={`tag round ${this.props.bet || ''}`}>
            MANCHE #{valToRoundFormat(this.props.value)}
          </span>
        }
        {
          this.props.type === "history" &&
          <span className={`tag history ${this.props.bet || ''}`}>
            {`${this.props.bet === 'hi' ? '+ HAUT' : this.props.bet === 'lo' ? '+ BAS' : this.props.bet === 'redraw' ? 'REDRAW' : this.props.bet === 'cashout' ? 'CASHOUT' : 'INITIAL'}`}
          </span>
        }

      </div>
    );
  }
}
