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
                { id: 1, name: 'Ivan', salary: 500, increase: false, star: true },
                { id: 2, name: 'Stepan', salary: 300, increase: true, star: false },
                { id: 3, name: 'Petr', salary: 800, increase: false, star: false }
            ]
        }

    }

    addItem = (name, salary) => {
        this.setState(({ data }) => {
            const newEmployee = {
                id: data.length + 1,
                name: name,
                salary: salary,
                increase: false,
                star: false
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

    onToggleProp = (id, prop) => {
        this.setState(({ data }) => ({
            data: data.map(item => {
                if (item.id === id) {
                    return { ...item, [prop]: !item[prop] }
                }
                return item
            })
        }))
    }

    render() {
        const employeesCount = this.state.data.length;
        const increaseCount = this.state.data.filter(item => item.increase).length;
        return (
            <div className="app">
                <InfoPanel employeesCount={employeesCount} increaseCount={increaseCount} />
                <div className="search-panel">
                    <SearchPanel />
                    <AppFilter />
                </div>

                <EmployeesList
                    data={this.state.data}
                    onDelete={this.deleteItem}
                    onToggleProp={this.onToggleProp}
                />
                <AddEmployeesPanel addNewEmployee={this.addItem} />
            </div>
        );
    }
}


export default App;