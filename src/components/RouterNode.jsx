import React from "react";

import routerIcon from "../assets/icons/router.png";
import activeIcon from "../assets/icons/active.png";
import standbyIcon from "../assets/icons/standby.png";
import failedIcon from "../assets/icons/failed.png";

function RouterNode({
    name,
    status = "normal"
}) {

    const getStatusIcon = () => {
        switch (status) {
            case "active":
                return activeIcon;

            case "standby":
                return standbyIcon;

            case "failed":
                return failedIcon;

            default:
                return null;
        }
    };

    return (
        <div className={`router-node ${status}`}>

            <img
                src={routerIcon}
                alt={name}
                className="router-image"
            />

            <h3>{name}</h3>

            {getStatusIcon() && (
                <img
                    src={getStatusIcon()}
                    alt={status}
                    className="status-icon"
                />
            )}

            <p>{status.toUpperCase()}</p>

        </div>
    );
}

export default RouterNode;