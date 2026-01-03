import { useMemo, useState } from "react";

import Stepper from "./components/stepper";
import DimensionForm from "./components/DimensionForm";
import MatrixForm from "./components/MatrixForm";
import ResultTable from "./components/ResultTable";

import { sortMatrixByRows } from "./utils/sortMatrix";
import type { Dimensions, Matrix } from "./types/matrix";

const Step = {
  DIMENSIONS: 0,
  MATRIX: 1,
  RESULT: 2,
} as const;

type Step = (typeof Step)[keyof typeof Step];

function App() {
  const [dimensions, setDimensions] = useState<Dimensions | null>(null);
  const [matrix, setMatrix] = useState<Matrix | null>(null);

  const currentStep: Step = !dimensions
    ? Step.DIMENSIONS
    : !matrix
    ? Step.MATRIX
    : Step.RESULT;

  const sortedMatrix = useMemo(() => {
    if (!matrix) return null;
    return sortMatrixByRows(matrix);
  }, [matrix]);

  const cardClass = `card ${
    currentStep === Step.DIMENSIONS
      ? "step-dimensions"
      : currentStep === Step.MATRIX
      ? "step-matrix"
      : "step-result"
  }`;

  return (
    <div className="app">
      <div className={cardClass}>
        <h1>مرتب‌سازی ماتریس</h1>

        <Stepper currentStep={currentStep} />

        {currentStep === Step.DIMENSIONS && (
          <div className="step step-dimensions">
            <DimensionForm onSubmit={setDimensions} />
          </div>
        )}

        {currentStep === Step.MATRIX && dimensions && (
          <div className="step step-matrix">
            <MatrixForm dimensions={dimensions} onSubmit={setMatrix} />
          </div>
        )}

        {currentStep === Step.RESULT && sortedMatrix && (
          <div className="step step-result">
            <ResultTable matrix={sortedMatrix} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
