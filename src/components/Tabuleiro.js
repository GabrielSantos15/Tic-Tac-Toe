import React from "react";
import "./module.Tabuleiro.css";

export default function Tabuleiro(props) {
  return (
    <div className={`tabu ${props.vibrar ? "vibrar" : ""}`}>
        {props.jogo.map((linha, i) =>
        linha.map((casa, j) => (
          <div
            key={`${i}-${j}`}
            className={`casa ${props.vencedorLinha.some(pos => pos[0] === i && pos[1] === j) ? "vencedora" : ""}`}
            data-pos={`${i}${j}`}
            data-simb={casa}
            onClick={props.jogarFunct}
          >
            {casa}
          </div>
        ))
      )}
    </div>
  );
}
