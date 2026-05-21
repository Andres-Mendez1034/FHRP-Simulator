import React from "react";

import cloudIcon from "../../assets/icons/cloud.png";
import switchIcon from "../../assets/icons/switch.png";
import routerIcon from "../../assets/icons/router.png";
import pcIcon from "../../assets/icons/pc.png";

function HSRPTopology({ step }) {

    const states = [

        {
            r1:"ACTIVE",
            r2:"STANDBY",

            r1ip:"192.168.1.2",
            r2ip:"192.168.1.3",

            event:"Gateway operativo",
            flow:
                "PC1 → VIP → R1 → Internet"
        },

        {
            r1:"ACTIVE",
            r2:"STANDBY",

            r1ip:"192.168.1.2",
            r2ip:"192.168.1.3",

            event:
                "Heartbeat HSRP",

            flow:
                "HELLO R1 → R2"
        },

        {
            r1:"FAILED",
            r2:"STANDBY",

            r1ip:"OFF",
            r2ip:"192.168.1.3",

            event:
                "Timeout detectado",

            flow:
                "Heartbeat perdido"
        },

        {
            r1:"FAILED",
            r2:"ACTIVE",

            r1ip:"OFF",
            r2ip:"192.168.1.3",

            event:
                "Failover",

            flow:
                "PC1 → VIP → R2"
        }

    ];

    const current = states[step];

    return (

        <div className="topology-card">

            <h2>

                HSRP Topology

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

                    </div>

                </div>

                <div className="line vertical"/>

                <div className="vip-box">

                    <b>

                        VIP Gateway

                    </b>

                    <p>

                        192.168.1.1

                    </p>

                    <small>

                        Shared Virtual IP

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
                        192.168.1.10

                    </small>

                    <small>

                        GW:
                        192.168.1.1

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

export default HSRPTopology;