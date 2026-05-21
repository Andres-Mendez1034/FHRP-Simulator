import React, { useState } from "react";

import HSRP from "./protocols/HSRP";
import VRRP from "./protocols/VRRP";
import GLBP from "./protocols/GLBP";

function App() {

    const [protocol, setProtocol] = useState("HSRP");

    const renderProtocol = () => {

        switch (protocol) {

            case "VRRP":
                return <VRRP />;

            case "GLBP":
                return <GLBP />;

            default:
                return <HSRP />;
        }
    };

    return (
        <div className="app">

            <header>

                <h1>
                    FHRP Simulator
                </h1>

                <div className="tabs">

                    <button
                        onClick={() =>
                            setProtocol("HSRP")
                        }
                    >
                        HSRP
                    </button>

                    <button
                        onClick={() =>
                            setProtocol("VRRP")
                        }
                    >
                        VRRP
                    </button>

                    <button
                        onClick={() =>
                            setProtocol("GLBP")
                        }
                    >
                        GLBP
                    </button>

                </div>

            </header>

            <main>
                {renderProtocol()}
            </main>

        </div>
    );
}

export default App;