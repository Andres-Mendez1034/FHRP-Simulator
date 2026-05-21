import React from "react";

import cloudIcon from "../../assets/icons/cloud.png";
import switchIcon from "../../assets/icons/switch.png";
import routerIcon from "../../assets/icons/router.png";
import pcIcon from "../../assets/icons/pc.png";

function GLBPTopology({ step }) {

    const states = [

        {
            avg:"R1",
            avf1:"R2",
            avf2:"R3",

            avgStatus:"ACTIVE",
            avf1Status:"READY",
            avf2Status:"READY",

            traffic:[
                "PC1 → R1",
                "PC2 → R2",
                "PC3 → R3"
            ]
        },

        {
            avg:"R1",
            avf1:"R2",
            avf2:"R3",

            avgStatus:"ACTIVE",
            avf1Status:"FORWARDING",
            avf2Status:"FORWARDING",

            traffic:[
                "PC1 → R1",
                "PC2 → R2",
                "PC3 → R3"
            ]
        },

        {
            avg:"OFF",
            avf1:"R2",
            avf2:"R3",

            avgStatus:"FAILED",
            avf1Status:"ACTIVE",
            avf2Status:"ACTIVE",

            traffic:[
                "PC1 → R2",
                "PC2 → R2",
                "PC3 → R3"
            ]
        },

        {
            avg:"R2",
            avf1:"R3",
            avf2:"READY",

            avgStatus:"ACTIVE",
            avf1Status:"FORWARDING",
            avf2Status:"READY",

            traffic:[
                "PC1 → R2",
                "PC2 → R2",
                "PC3 → R3"
            ]
        }

    ];

    const current = states[step];

    return (

        <div className="topology-card">

            <h2>
                GLBP Topology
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

                <div className="vip-box">

                    <b>
                        VIP
                    </b>

                    <p>
                        172.16.1.1
                    </p>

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

                <div className="router-row">

                    <div className="router-box">

                        <img
                            src={routerIcon}
                            className="topology-router"
                        />

                        <b>
                            AVG
                        </b>

                        <p>

                            {current.avg}

                        </p>

                        <small>

                            172.16.1.2

                        </small>

                        <small>

                            {current.avgStatus}

                        </small>

                    </div>

                    <div className="router-box">

                        <img
                            src={routerIcon}
                            className="topology-router"
                        />

                        <b>
                            AVF1
                        </b>

                        <p>

                            {current.avf1}

                        </p>

                        <small>

                            172.16.1.3

                        </small>

                        <small>

                            {current.avf1Status}

                        </small>

                    </div>

                    <div className="router-box">

                        <img
                            src={routerIcon}
                            className="topology-router"
                        />

                        <b>
                            AVF2
                        </b>

                        <p>

                            {current.avf2}

                        </p>

                        <small>

                            172.16.1.4

                        </small>

                        <small>

                            {current.avf2Status}

                        </small>

                    </div>

                </div>

                <div className="line vertical"/>

                <div className="pc-row">

                    {[1,2,3].map(
                        (pc)=>(

                        <div
                            key={pc}
                            className="pc-box"
                        >

                            <img
                                src={pcIcon}
                                className="topology-pc"
                            />

                            <b>

                                PC{pc}

                            </b>

                            <small>

                                172.16.1.1{pc}

                            </small>

                            <small>

                                GW:
                                172.16.1.1

                            </small>

                        </div>

                    ))}

                </div>

            </div>

            <div className="traffic-box">

                <h3>

                    Load Distribution

                </h3>

                {current.traffic.map(
                    (route,index)=>(

                    <p key={index}>

                        {route}

                    </p>

                ))}

            </div>

        </div>

    );

}

export default GLBPTopology;