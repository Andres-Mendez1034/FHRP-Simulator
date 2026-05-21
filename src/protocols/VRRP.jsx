import React, { useState } from "react";

import RouterNode from "../components/RouterNode";
import Controls from "../components/Controls";
import StepIndicator from "../components/StepIndicator";

import VRRPTopology from "../components/topology/VRRPTopology";

const steps = [

    {
        title: "Topología inicial",

        routers: [
            { name: "MASTER (R1)", status: "active" },
            { name: "BACKUP (R2)", status: "standby" }
        ],

        description:
            "VRRP inicia con R1 como MASTER y R2 como BACKUP compartiendo una IP virtual común.",

        details: [
            "VIP: 10.10.10.1",
            "R1 = MASTER",
            "R2 = BACKUP",
            "Grupo VRRP activo"
        ],

        config: [
            "=== R1 CONFIG ===",
            "interface g0/0",
            "ip address 10.10.10.2 255.255.255.0",
            "vrrp 1 ip 10.10.10.1",
            "vrrp 1 priority 120",
            "vrrp 1 preempt",

            "",
            "=== R2 CONFIG ===",
            "interface g0/0",
            "ip address 10.10.10.3 255.255.255.0",
            "vrrp 1 ip 10.10.10.1",
            "vrrp 1 priority 100"
        ],

        logs: [
            "[VRRP] Group 1 initialized",
            "[R1] elected MASTER",
            "[R2] set to BACKUP",
            "[VIP] 10.10.10.1 assigned to R1"
        ]
    },

    {
        title: "Elección por prioridad",

        routers: [
            { name: "MASTER (R1)", status: "active" },
            { name: "BACKUP (R2)", status: "standby" }
        ],

        description:
            "VRRP selecciona el MASTER basado en la prioridad más alta.",

        details: [
            "R1 priority = 120",
            "R2 priority = 100",
            "MASTER mantiene control"
        ],

        config: [
            "vrrp 1 advertisement-interval 1",
            "priority comparison active"
        ],

        logs: [
            "[VRRP] advertisements sent",
            "[R1] higher priority detected",
            "[R1] remains MASTER"
        ]
    },

    {
        title: "Fallo del MASTER",

        routers: [
            { name: "MASTER (R1)", status: "failed" },
            { name: "BACKUP (R2)", status: "standby" }
        ],

        description:
            "R1 deja de enviar anuncios VRRP y el grupo detecta la caída.",

        details: [
            "Advertisements perdidos",
            "Timeout VRRP",
            "Elección iniciada"
        ],

        config: [
            "!!! FAILURE DETECTED !!!",
            "R1 unreachable",
            "VRRP master election triggered"
        ],

        logs: [
            "[VRRP] ADVERTISEMENT timeout",
            "[R1] marked FAILED",
            "[R2] preparing MASTER takeover"
        ]
    },

    {
        title: "Nuevo MASTER",

        routers: [
            { name: "R1", status: "failed" },
            { name: "MASTER (R2)", status: "active" }
        ],

        description:
            "R2 asume el rol MASTER manteniendo la VIP sin interrupciones.",

        details: [
            "R2 = nuevo MASTER",
            "VIP estable",
            "Convergencia rápida"
        ],

        config: [
            "[VRRP] election completed",
            "R2 promoted to MASTER",
            "VIP moved to R2"
        ],

        logs: [
            "[VRRP] STATE CHANGE: BACKUP → MASTER",
            "[R2] now MASTER",
            "[VIP] 10.10.10.1 active on R2",
            "[NETWORK] failover complete"
        ]
    }

];

function VRRP(){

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

        <div className="vrrp-container">

            <h1>VRRP - Virtual Router Redundancy Protocol</h1>

            <StepIndicator
                steps={steps}
                currentStep={currentStep}
            />

            <VRRPTopology step={currentStep} />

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

export default VRRP;