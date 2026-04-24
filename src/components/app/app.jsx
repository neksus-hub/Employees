import InfoPanel from "../info-panel/info-panel";
import SearchPanel from "../search/search";
import AppFilter from "../app-filter/app-filter";
import EmployeesListItem from "../employees-list-item/employees-list-item";
import EmployeesList from "../employees-list/employees-list";
import "./app.css";
import AddEmployeesPanel from "../add-employees-panel/add-employees-panel";


function App() {
    return (
        <div className="app">
            <InfoPanel />
            <div className="search-panel">
                <SearchPanel />
                <AppFilter />
            </div>

            <EmployeesList />
            <AddEmployeesPanel />
        </div>
    );
}

export default App;