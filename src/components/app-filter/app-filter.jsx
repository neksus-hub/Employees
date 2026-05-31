import './app-filter.css'

const AppFilter = (props) => {

    const filterArr = [
        { name: 'all', label: 'Все сотрудники' },
        { name: 'star', label: 'На повышение' },
        { name: 'moreThousand', label: ' З/п более 1000$' },
    ]

    const buttons = filterArr.map(item => {
        const activeFilter = props.filter === item.name;
        const clazz = activeFilter ? 'btn-light' : 'btn-outline-light'
        return (
            <button
                className={`btn ${clazz}`}
                type="button"
                key={item.name}
                onClick={() => props.onFilterSelect(item.name)}>
                {item.label}
            </button>
        )
    })


    return (
        <div className="btn-group">
            {buttons}
        </div>
    )

}

export default AppFilter