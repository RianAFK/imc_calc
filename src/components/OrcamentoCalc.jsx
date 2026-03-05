import Button from "./Button"
import "./OrcamentoCalc.css"
import { useState } from "react"

const imcCalc = ({ calcImc }) => {

    const [ValorHora, setValorHora] = useState();
    const [QtdHora, setQtdHora] = useState();

    const clearForms = (e) => {
        e.preventDefault();

        setValorHora("");
        setQtdHora("");
    };

    // 10. Validar dados, só números e virgula
    const validDigits = (text) => {
        return text.replace(/[^0-9,]/g, "")
    }

    const handleValorHoraChange = (e) => {
        const updatedValue = validDigits(e.target.value)
        setValorHora(updatedValue)
    };

    const handleQtdHoraChange = (e) => {
        const updatedValue = validDigits(e.target.value)
        setQtdHora(updatedValue)
    };

    return (
        <div id="calc-container">
            <h2>Calculadora de Orçamento</h2>
            <form id="imc-form">
                <div className="form-inputs">
                    <div className="form-control">
                        <label htmlFor="ValorHora">Valor por Hora: </label>
                        <input type="text"
                            name="ValorHora"
                            id="ValorHora"
                            placeholder="Exemplo 50"
                            onChange={(e) => handleValorHoraChange(e)}
                            value={ValorHora} />
                    </div>
                    <div className="form-control">
                        <label htmlFor="QtdHora">Quantidade de Horas: </label>
                        <input type="text"
                            name="QtdHora"
                            id="QtdHora" placeholder="Exemplo 24"
                            onChange={(e) => handleQtdHoraChange(e)}
                            value={QtdHora} />
                    </div>
                </div>
                <div className="action-control">
                    <Button id="calc-btn" text="Calcular" action={(e) => calcImc(e, ValorHora, QtdHora)} />
                    <Button id="clear-btn" text="Limpar" action={clearForms} />
                </div>
            </form>
        </div>
    )
}

export default imcCalc