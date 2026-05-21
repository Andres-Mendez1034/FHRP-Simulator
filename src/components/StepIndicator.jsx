import React from "react";

function StepIndicator({
    steps = [],
    currentStep = 0
}) {
    return (
        <div className="step-indicator">

            {steps.map((step, index) => {

                const isActive = index === currentStep;
                const isCompleted = index < currentStep;

                return (
                    <div
                        key={index}
                        className={`step-item 
                            ${isActive ? "active" : ""}
                            ${isCompleted ? "completed" : ""}
                        `}
                    >

                        <div className="step-circle">
                            {index + 1}
                        </div>

                        <span>
                            {step.title}
                        </span>

                    </div>
                );
            })}

        </div>
    );
}

export default StepIndicator;