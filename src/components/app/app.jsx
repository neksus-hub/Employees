import InfoPanel from "../info-panel/info-panel";
import SearchPanel from "../search/search";
import AppFilter from "../app-filter/app-filter";
import EmployeesListItem from "../employees-list-item/employees-list-item";
import EmployeesList from "../employees-list/employees-list";
import "./app.css";
import AddEmployeesPanel from "../add-employees-panel/add-employees-panel";


function App() {

    const data = [
        { name: 'Ivan', salary: 500, increase: true },
        { name: 'Stepan', salary: 300, increase: true },
        { name: 'Petr', salary: 800, increase: true }
    ];

    return (
        <div className="app">
            <InfoPanel />
            <div className="search-panel">
                <SearchPanel />
                <AppFilter />
            </div>

            <EmployeesList data={data} />
            <AddEmployeesPanel />
        </div>
    );
}

export default App;