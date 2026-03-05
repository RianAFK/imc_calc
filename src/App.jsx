import ImcCalc from "./components/OrcamentoCalc";
import ImcTable from "./components/OrcamentoTable";
import { data } from "./data/projetoData";
import { useState } from "react";
import "./App.css";

function App() {
  const calcImc = (e, ValorHora, QtdHora) => {
    e.preventDefault();

    if (!QtdHora || !ValorHora) return;

    const QtdHoraFloat = +QtdHora.replace(",", ".");
    const ValorHoraFloat = +ValorHora.replace(",", ".");

    const imcResult = (ValorHoraFloat * QtdHoraFloat).toFixed(1);

    setImc(imcResult);

    data.forEach((item) => {
      if (imcResult >= item.min && imcResult <= item.max) {
        setInfo(item.info);
        setInfoClass(item.infoClass);
      }
    });

    if (!info) return;
  };

  // 12. Função de resetar calculadora
  const resetCalc = (e) => {
    setImc("");
    setInfo("");
    setInfoClass("");
  };

  const [imc, setImc] = useState("");
  const [info, setInfo] = useState("");
  const [infoClass, setInfoClass] = useState("");

  return (
    <div className="container">
      {/* Na primeira parte ir até os parentes amarelo */}
      {!imc ? (
        <ImcCalc calcImc={calcImc} />
      ) : (
        <ImcTable
          data={data}
          imc={imc}
          info={info}
          infoClass={infoClass}
          resetCalc={resetCalc}
        />
      )}
    </div>
  );
}

export default App;
