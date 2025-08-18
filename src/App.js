import "./App.css";
import Tabuleiro from "./components/Tabuleiro";
import { useState } from "react";

function App() {
  const jogoInicial = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];

  const [jogo, setJogo] = useState([
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ]);
  const [simboloAtual, setSimboloAtual] = useState("X");
  const [textStatus, setTextStatus] = useState(
    "Vez do jogador " + simboloAtual
  );
  const [jogando, setJogando] = useState(true);

  const [vencedorLinha, setVencedorLinha] = useState([]);
  const [vibrar, setVibrar] = useState(false);

  const verificarVitoria = () => {
    // linhas
    for (let l = 0; l < 3; l++) {
      if (
        jogo[l][0] === simboloAtual &&
        jogo[l][1] === simboloAtual &&
        jogo[l][2] === simboloAtual
      ) {
        return [
          [l, 0],
          [l, 1],
          [l, 2],
        ];
      }
    }

    // colunas
    for (let c = 0; c < 3; c++) {
      if (
        jogo[0][c] === simboloAtual &&
        jogo[1][c] === simboloAtual &&
        jogo[2][c] === simboloAtual
      ) {
        return [
          [0, c],
          [1, c],
          [2, c],
        ];
      }
    }

    // diagonal principal
    if (
      jogo[0][0] === simboloAtual &&
      jogo[1][1] === simboloAtual &&
      jogo[2][2] === simboloAtual
    ) {
      return [
        [0, 0],
        [1, 1],
        [2, 2],
      ];
    }

    // diagonal secundária
    if (
      jogo[0][2] === simboloAtual &&
      jogo[1][1] === simboloAtual &&
      jogo[2][0] === simboloAtual
    ) {
      return [
        [0, 2],
        [1, 1],
        [2, 0],
      ];
    }

    return null;
  };

  const verificaEmpate = () => {
    let empate = true;
    for (let l = 0; l < 3; l++) {
      for (let c = 0; c < 3; c++) {
        if (jogo[l][c] === "") empate = false;
      }
    }
    return empate;
  };

  const trocaJogador = () => {
    const novoSimbolo = simboloAtual === "X" ? "O" : "X";
    setSimboloAtual(novoSimbolo);
    setTextStatus("Vez do jogador " + novoSimbolo);
  };

  const retPosicao = (e) => {
    const p = e.target.getAttribute("data-pos");
    const pos = [parseInt(p.substring(0, 1)), parseInt(p.substring(1, 2))];
    return pos;
  };

  const BtnJogarNovamente = () => {
    if (!jogando) {
      return (
        <button onClick={reiniciar} className="restart">
          Jogar novamente
        </button>
      );
    }
    return null;
  };

  const verficaEspacoVazio = (e) => {
    return jogo[retPosicao(e)[0]][retPosicao(e)[1]] === "";
  };

  const joga = (e) => {
    if (jogando) {
      if (verficaEspacoVazio(e)) {
        jogo[retPosicao(e)[0]][retPosicao(e)[1]] = simboloAtual;

        const linhaVitoria = verificarVitoria();
        if (linhaVitoria) {
          setVencedorLinha(linhaVitoria);
          setTextStatus("Jogador " + simboloAtual + " venceu");
          setJogando(false);
          return;
        }

        if (verificaEmpate()) {
          setTextStatus("Empate");
          setJogando(false);
        }

        trocaJogador();
      } else {
        setVibrar(true);
        // desativa após 300ms para poder usar de novo
        setTimeout(() => setVibrar(false), 300);
        return;
      }
    }
  };

  const reiniciar = () => {
    setJogando(true);
    setJogo(jogoInicial);
    setVencedorLinha([]);
    setSimboloAtual("X");
    setTextStatus("Vez do jogador X");
  };

  return (
    <main>
      <h1>Tic Tac Toe</h1>
      <p>{textStatus}</p>
      <Tabuleiro
        jogo={jogo}
        jogarFunct={joga}
        vencedorLinha={vencedorLinha}
        vibrar={vibrar}
      />
      <BtnJogarNovamente />
    </main>
  );
}

export default App;
