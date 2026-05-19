import './info-panel.css'

const InfoPanel = ({ employeesCount, increaseCount }) => {
    return (
        <div className="info-panel">
            <h1>Учет сотрудников в компании</h1>
            <h2>Общее число сотрудников {employeesCount}</h2>
            <h2>Премию получат: {increaseCount}</h2>
        </div>
    )
}

export default InfoPanel;