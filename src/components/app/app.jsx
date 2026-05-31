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
                { id: 1, name: 'Ivan', salary: 1500, increase: false, star: true },
                { id: 2, name: 'Stepan', salary: 1300, increase: true, star: false },
                { id: 3, name: 'Petr', salary: 800, increase: false, star: false }
            ],
            term: '',
            filter: ''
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

    searchEmp = (items, term) => {
        if (term.length === 0) {
            return items
        }

        return items.filter(item => {
            return item.name.indexOf(term) > -1
        })
    }

    onSearchUpdate = (term) => {
        this.setState({ term });
    }

    onFilterSelect = (filter) => {
        this.setState({ filter });
    }

    filterEmployee = (data, filter) => {
        switch (filter) {
            case 'star': return data.filter(item => item.star)
            case 'moreThousand': return data.filter(item => item.salary > 1000)
            default: return data
        }
    }

    onChangeSalary = (e, id, data) => {
        const newSalary = e.target.value
        /*         data.map(item => {
                    if (item.id === id) {
                        console.log(e.target.value)
                    }
                }) */
        this.setState(({ data }) => ({
            data: data.map(item => {
                if (item.id === id) {
                    return { ...item, salary: newSalary }
                }

                return item
            })
        }))
    }

    render() {
        const { data, term, filter } = this.state;
        const employeesCount = this.state.data.length;
        const increaseCount = this.state.data.filter(item => item.increase).length;
        const visibleData = this.filterEmployee(this.searchEmp(data, term), filter)
        return (
            <div className="app">
                <InfoPanel employeesCount={employeesCount} increaseCount={increaseCount} />
                <div className="search-panel">
                    <SearchPanel onSearchUpdate={this.onSearchUpdate} />
                    <AppFilter filter={filter} onFilterSelect={this.onFilterSelect} />
                </div>

                <EmployeesList
                    data={visibleData}
                    onDelete={this.deleteItem}
                    onToggleProp={this.onToggleProp}
                    onChangeSalary={this.onChangeSalary}
                />
                <AddEmployeesPanel addNewEmployee={this.addItem} />
            </div>
        );
    }
}


export default App;