import type { Matrix } from "../types/matrix";

export function sortMatrixByRows(matrix: Matrix): Matrix {
  return matrix.map((row, rowIndex) =>
    [...row].sort((a, b) => (rowIndex % 2 !== 0 ? a - b : b - a))
  );
}
