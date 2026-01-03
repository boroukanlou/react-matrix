import { useMemo, useState } from "react";

import Stepper from "./components/stepper";
import DimensionForm from "./components/DimensionForm";
import MatrixForm from "./components/MatrixForm";
import ResultTable from "./components/ResultTable";

import { sortMatrixByRows } from "./utils/sortMatrix";
import type { Dimensions, Matrix } from "./types/matrix";

/**
 * Step definitions (erasable & type-safe)
 */
const Step = {
  DIMENSIONS: 0,
  MATRIX: 1,
  RESULT: 2,
} as const;

type Step = (typeof Step)[keyof typeof Step];

function App() {
  const [dimensions, setDimensions] = useState<Dimensions | null>(null);
  const [matrix, setMatrix] = useState<Matrix | null>(null);

  /**
   * Derive current step from state
   */
  const currentStep: Step = !dimensions
    ? Step.DIMENSIONS
    : !matrix
    ? Step.MATRIX
    : Step.RESULT;

  /**
   * Sort matrix only when matrix changes
   */
  const sortedMatrix = useMemo(() => {
    if (!matrix) return null;
    return sortMatrixByRows(matrix);
  }, [matrix]);

  return (
    <div className="app">
      <div className="card">
        <h1>مرتب‌سازی ماتریس</h1>

        {/* Stepper */}
        <Stepper currentStep={currentStep} />

        {/* Step 1: Dimensions */}
        {currentStep === Step.DIMENSIONS && (
          <DimensionForm onSubmit={setDimensions} />
        )}

        {/* Step 2: Matrix */}
        {currentStep === Step.MATRIX && dimensions && (
          <MatrixForm dimensions={dimensions} onSubmit={setMatrix} />
        )}

        {/* Step 3: Result */}
        {currentStep === Step.RESULT && sortedMatrix && (
          <ResultTable matrix={sortedMatrix} />
        )}
      </div>
    </div>
  );
}

export default App;
