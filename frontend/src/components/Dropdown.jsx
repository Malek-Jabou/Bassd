import "./Dropdown.css";

export default function Dropdown({ itemsMenu, classeIcone }) {
    return (
        <div className="dropdown">
        <button
            type="button"
            className="bouton-toggle-custom"
            data-bs-toggle="dropdown" 
            aria-expanded="false"
            aria-label="Plus d'options"
        >
            <i className={classeIcone}></i>

        </button>

        <ul className="dropdown-menu custom-dropdown-menu">
            {itemsMenu.map((item, index) => {
                if (item.type === "divider") {
                    return <hr key={index} className="dropdown-divider custom-divider" />;
                }

                return (
                    <li key={item.key || index}>
                        <button
                            className={`dropdown-item custom-item ${item.danger ? "danger" : ""}`}
                            onClick={item.onClick}
                        >

                            <i className={`icone-option ${item.classeIcone}`}></i>
                            {item.titre}
                        </button>

                    </li>
                );
            })}
        </ul>
        </div>
    );
}
  