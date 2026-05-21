import React, { useState } from "react";

import RouterNode from "../components/RouterNode";
import Controls from "../components/Controls";
import StepIndicator from "../components/StepIndicator";

import HSRPTopology from "../components/topology/HSRPTopology";

const steps = [

    {
        title: "Topología inicial",

        routers: [
            { name: "ACTIVE (R1)", status: "active" },
            { name: "STANDBY (R2)", status: "standby" }
        ],

        description:
            "HSRP inicia con R1 como ACTIVE y R2 como STANDBY compartiendo una IP virtual (VIP).",

        details: [
            "VIP: 192.168.1.1",
            "R1 = ACTIVE",
            "R2 = STANDBY",
            "Grupo HSRP activo"
        ],

        config: [
            "=== R1 CONFIG ===",
            "interface g0/0",
            "ip address 192.168.1.2 255.255.255.0",
            "standby 1 ip 192.168.1.1",
            "standby 1 priority 110",
            "standby 1 preempt",

            "",
            "=== R2 CONFIG ===",
            "interface g0/0",
            "ip address 192.168.1.3 255.255.255.0",
            "standby 1 ip 192.168.1.1",
            "standby 1 priority 100"
        ],

        logs: [
            "[HSRP] Group 1 initialized",
            "[R1] elected ACTIVE",
            "[R2] set to STANDBY",
            "[VIP] 192.168.1.1 assigned to R1"
        ]
    },

    {
        title: "Heartbeat (Hello packets)",

        routers: [
            { name: "ACTIVE (R1)", status: "active" },
            { name: "STANDBY (R2)", status: "standby" }
        ],

        description:
            "R1 envía mensajes Hello para mantener la sincronización del grupo HSRP.",

        details: [
            "Hello packets activos",
            "R2 monitorea estado",
            "Timers HSRP activos"
        ],

        config: [
            "standby 1 timers 1 3",
            "hello interval = 1s",
            "hold timer = 3s"
        ],

        logs: [
            "[HSRP] HELLO sent every 1s",
            "[R2] receiving keepalives",
            "[STATE] stable synchronization"
        ]
    },

    {
        title: "Fallo del ACTIVE",

        routers: [
            { name: "ACTIVE (R1)", status: "failed" },
            { name: "STANDBY (R2)", status: "standby" }
        ],

        description:
            "R1 deja de responder y se pierden los mensajes Hello del grupo HSRP.",

        details: [
            "Heartbeat perdido",
            "Hold timer expirado",
            "Failover iniciado"
        ],

        config: [
            "!!! FAILURE DETECTED !!!",
            "R1 unreachable",
            "HSRP hold timer expired"
        ],

        logs: [
            "[HSRP] HELLO timeout detected",
            "[R1] marked FAILED",
            "[R2] detecting failure",
            "[HSRP] election triggered"
        ]
    },

    {
        title: "Conmutación (Failover)",

        routers: [
            { name: "R1", status: "failed" },
            { name: "ACTIVE (R2)", status: "active" }
        ],

        description:
            "R2 asume el rol ACTIVE manteniendo la misma IP virtual sin interrupción del servicio.",

        details: [
            "Nuevo ACTIVE = R2",
            "VIP estable (192.168.1.1)",
            "Convergencia rápida"
        ],

        config: [
            "standby 1 state ACTIVE",
            "VIP migrated to R2",
            "failover complete"
        ],

        logs: [
            "[HSRP] STATE CHANGE",
            "[R2] promoted to ACTIVE",
            "[VIP] 192.168.1.1 now on R2",
            "[NETWORK] recovery successful"
        ]
    }

];

function HSRP(){

    const [currentStep, setCurrentStep] = useState(0);

    const step = steps[currentStep];

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    return (

        <div className="hsrp-container">

            <h1>HSRP - Hot Standby Router Protocol</h1>

            <StepIndicator
                steps={steps}
                currentStep={currentStep}
            />

            <HSRPTopology step={currentStep} />

            <div className="routers">

                {step.routers.map(router => (
                    <RouterNode
                        key={router.name}
                        name={router.name}
                        status={router.status}
                    />
                ))}

            </div>

            {/* INFO PANEL */}
            <div className="info-panel">

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <ul>
                    {step.details.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>

                {/* CONFIG */}
                <div className="config-box">
                    <h4>Configuración Cisco</h4>
                    <pre>{step.config.join("\n")}</pre>
                </div>

                {/* LOGS */}
                <div className="config-box">
                    <h4>Logs de red</h4>
                    <pre>{step.logs.join("\n")}</pre>
                </div>

            </div>

            <Controls
                currentStep={currentStep}
                totalSteps={steps.length}
                onNext={nextStep}
                onPrev={prevStep}
            />

        </div>
    );
}

export default HSRP;