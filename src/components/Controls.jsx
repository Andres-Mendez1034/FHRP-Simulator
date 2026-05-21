import React from "react";

function Controls({
    currentStep,
    totalSteps,
    onNext,
    onPrev
}) {
    return (
        <div className="controls">

            <button
                onClick={onPrev}
                disabled={currentStep === 0}
            >
                ← Anterior
            </button>

            <span>
                Paso {currentStep + 1} / {totalSteps}
            </span>

            <button
                onClick={onNext}
                disabled={currentStep === totalSteps - 1}
            >
                Siguiente →
            </button>

        </div>
    );
}

export default Controls;