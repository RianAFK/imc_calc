import Button from './Button'
import "./OrcamentoTable.css"


const imcTable = ({ data, imc, info, infoClass, resetCalc, complexity }) => {
    return (
        <div id="result-container">

            <p id="imc-number">Valor Total: <span className={infoClass}> {imc} </span></p>
            <p id="imc-info"> Situação Atual: <span className={infoClass}> {info} </span> </p>
            <p id="imc-complexity">Complexidade: <span className={infoClass}> {complexity} </span></p>

            <h3>Confira as classificações:</h3>
            
            <div className="imc-table">

                <div className="table-header">
                    <h4>Faixa de Preço</h4>
                    <h4>Classificação</h4>
                    <h4>O que o cliente leva</h4>
                </div>

                {data.map((item) => (
                    <div className="table-data" key={item.info}>
                        <p>{item.classification}</p>
                        <p>{item.info}</p>
                        <p>{item.otherinfo}</p>
                    </div>
                ))}

            </div>
            <Button id="back-btn" text="voltar" action={resetCalc} />
        </div>
    )
}

export default imcTable