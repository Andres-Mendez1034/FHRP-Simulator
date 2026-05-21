import React, { useState } from "react";

import RouterNode from "../components/RouterNode";
import Controls from "../components/Controls";
import StepIndicator from "../components/StepIndicator";

import GLBPTopology from "../components/topology/GLBPTopology";

const steps = [

    {
        title: "Topología inicial",

        routers: [
            { name: "AVG (R1)", status: "active" },
            { name: "AVF1 (R2)", status: "standby" },
            { name: "AVF2 (R3)", status: "standby" }
        ],

        description:
            "GLBP inicia con R1 como AVG (Active Virtual Gateway) controlando la asignación de gateways virtuales.",

        details: [
            "VIP: 172.16.1.1",
            "R1 = AVG",
            "R2/R3 en espera",
            "Grupo GLBP activo"
        ],

        config: [
            "=== R1 CONFIG ===",
            "interface g0/0",
            "ip address 172.16.1.2 255.255.255.0",
            "glbp 1 ip 172.16.1.1",
            "glbp 1 priority 150",
            "glbp 1 preempt",

            "",
            "=== R2 CONFIG ===",
            "interface g0/0",
            "ip address 172.16.1.3 255.255.255.0",
            "glbp 1 ip 172.16.1.1",

            "",
            "=== R3 CONFIG ===",
            "interface g0/0",
            "ip address 172.16.1.4 255.255.255.0",
            "glbp 1 ip 172.16.1.1"
        ],

        logs: [
            "[GLBP] Group 1 initialized",
            "[R1] elected as AVG",
            "[R2] standby AVF ready",
            "[R3] standby AVF ready",
            "[VIP] 172.16.1.1 active"
        ]
    },

    {
        title: "Balanceo de carga",

        routers: [
            { name: "AVG (R1)", status: "active" },
            { name: "AVF1 (R2)", status: "active" },
            { name: "AVF2 (R3)", status: "active" }
        ],

        description:
            "GLBP distribuye tráfico entre múltiples AVF usando balanceo de carga automático.",

        details: [
            "Round Robin activo",
            "Carga distribuida",
            "Todos reenvían tráfico"
        ],

        config: [
            "glbp 1 load-balancing round-robin",
            "AVF assignment active"
        ],

        logs: [
            "[GLBP] Load balancing enabled",
            "[R1] acting as AVG",
            "[R2] forwarding traffic",
            "[R3] forwarding traffic",
            "[TRAFFIC] distributed across AVFs"
        ]
    },

    {
        title: "Fallo del AVG",

        routers: [
            { name: "AVG (R1)", status: "failed" },
            { name: "AVF1 (R2)", status: "active" },
            { name: "AVF2 (R3)", status: "active" }
        ],

        description:
            "R1 falla y GLBP inicia proceso de elección de nuevo AVG automáticamente.",

        details: [
            "AVG OFF",
            "Heartbeat perdido",
            "Election iniciada"
        ],

        config: [
            "!!! FAILURE DETECTED !!!",
            "R1 unreachable",
            "GLBP election triggered"
        ],

        logs: [
            "[GLBP] HELLO timeout detected",
            "[R1] marked FAILED",
            "[GLBP] triggering new AVG election",
            "[R2/R3] maintaining forwarding state"
        ]
    },

    {
        title: "Recuperación",

        routers: [
            { name: "AVG (R2)", status: "active" },
            { name: "AVF2 (R3)", status: "active" },
            { name: "R1", status: "failed" }
        ],

        description:
            "R2 asume el rol de AVG y el balanceo continúa sin interrupción.",

        details: [
            "Nuevo AVG = R2",
            "VIP estable",
            "Convergencia completa"
        ],

        config: [
            "[GLBP] election complete",
            "R2 promoted to AVG",
            "traffic redistribution active"
        ],

        logs: [
            "[GLBP] STATE CHANGE",
            "[R2] now AVG",
            "[VIP] 172.16.1.1 maintained",
            "[NETWORK] failover successful"
        ]
    }

];

function GLBP(){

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

        <div className="glbp-container">

            <h1>GLBP - Gateway Load Balancing Protocol</h1>

            <StepIndicator
                steps={steps}
                currentStep={currentStep}
            />

            <GLBPTopology step={currentStep} />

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

export default GLBP;