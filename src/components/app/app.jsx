import { Component } from "react";

import InfoPanel from "../info-panel/info-panel";
import SearchPanel from "../search/search";
import AppFilter from "../app-filter/app-filter";
import EmployeesListItem from "../employees-list-item/employees-list-item";
import EmployeesList from "../employees-list/employees-list";
import "./app.css";
import AddEmployeesPanel from "../add-employees-panel/add-employees-panel";


class App extends Component {

    constructor(props) {
        super(props);
        this.state = {
            data: [
                { id: 1, name: 'Ivan', salary: 500, increase: false },
                { id: 2, name: 'Stepan', salary: 300, increase: false },
                { id: 3, name: 'Petr', salary: 800, increase: false }
            ]
        }

    }

    addItem = (name, salary) => {
        this.setState(({ data }) => {
            const newEmployee = {
                id: data.length + 1,
                name: name,
                salary: salary,
                increase: false
            }
            return {
                data: [...data, newEmployee]
            }
        })
    }


    deleteItem = (id) => {
        this.setState(({ data }) => {
            return {
                data: data.filter(item => item.id !== id)
            }
        })
    }

    render() {
        console.log(this.state.data)
        return (
            <div className="app">
                <InfoPanel />
                <div className="search-panel">
                    <SearchPanel />
                    <AppFilter />
                </div>

                <EmployeesList
                    data={this.state.data}
                    onDelete={this.deleteItem}
                />
                <AddEmployeesPanel addNewEmployee={this.addItem} />
            </div>
        );
    }
}


export default App;