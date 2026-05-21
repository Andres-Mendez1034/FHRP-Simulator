import React from "react";

import cloudIcon from "../../assets/icons/cloud.png";
import switchIcon from "../../assets/icons/switch.png";
import routerIcon from "../../assets/icons/router.png";
import pcIcon from "../../assets/icons/pc.png";

function VRRPTopology({ step }) {

    const states = [

        {
            r1:"MASTER",
            r2:"BACKUP",

            r1ip:"10.10.10.2",
            r2ip:"10.10.10.3",

            priority1:"120",
            priority2:"100",

            event:
                "Elección inicial",

            flow:
                "PC1 → VIP → R1 → Internet"
        },

        {
            r1:"MASTER",
            r2:"BACKUP",

            r1ip:"10.10.10.2",
            r2ip:"10.10.10.3",

            priority1:"120",
            priority2:"100",

            event:
                "Anuncios VRRP",

            flow:
                "Advertisement R1 → R2"
        },

        {
            r1:"FAILED",
            r2:"BACKUP",

            r1ip:"OFF",
            r2ip:"10.10.10.3",

            priority1:"0",
            priority2:"100",

            event:
                "MASTER fuera de servicio",

            flow:
                "Timeout VRRP"
        },

        {
            r1:"FAILED",
            r2:"MASTER",

            r1ip:"OFF",
            r2ip:"10.10.10.3",

            priority1:"0",
            priority2:"100",

            event:
                "Nuevo MASTER",

            flow:
                "PC1 → VIP → R2"
        }

    ];

    const current = states[step];

    return (

        <div className="topology-card">

            <h2>

                VRRP Topology

            </h2>

            <div className="topology-network">

                <img
                    src={cloudIcon}
                    className="topology-cloud"
                />

                <p>

                    INTERNET

                </p>

                <div className="line vertical"/>

                <div className="router-row">

                    <div className="router-box">

                        <img
                            src={routerIcon}
                            className="topology-router"
                        />

                        <b>

                            R1

                        </b>

                        <small>

                            {current.r1ip}

                        </small>

                        <small>

                            {current.r1}

                        </small>

                        <small>

                            Priority:
                            {current.priority1}

                        </small>

                    </div>

                    <div className="router-box">

                        <img
                            src={routerIcon}
                            className="topology-router"
                        />

                        <b>

                            R2

                        </b>

                        <small>

                            {current.r2ip}

                        </small>

                        <small>

                            {current.r2}

                        </small>

                        <small>

                            Priority:
                            {current.priority2}

                        </small>

                    </div>

                </div>

                <div className="line vertical"/>

                <div className="vip-box">

                    <b>

                        Virtual Router

                    </b>

                    <p>

                        VIP:
                        10.10.10.1

                    </p>

                    <small>

                        Shared Gateway

                    </small>

                </div>

                <div className="line vertical"/>

                <img
                    src={switchIcon}
                    className="topology-switch"
                />

                <p>

                    SWITCH L2

                </p>

                <div className="line vertical"/>

                <div className="pc-box">

                    <img
                        src={pcIcon}
                        className="topology-pc"
                    />

                    <b>

                        PC1

                    </b>

                    <small>

                        IP:
                        10.10.10.10

                    </small>

                    <small>

                        GW:
                        10.10.10.1

                    </small>

                </div>

            </div>

            <div className="traffic-box">

                <h3>

                    Current State

                </h3>

                <p>

                    {current.event}

                </p>

                <p>

                    {current.flow}

                </p>

            </div>

        </div>

    );

}

export default VRRPTopology;