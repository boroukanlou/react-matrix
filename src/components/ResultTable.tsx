import type { Matrix } from "../types/matrix";

interface Props {
  matrix: Matrix;
}

export default function ResultTable({ matrix }: Props) {
  return (
    <div className="step result">
      <h2>نتیجه مرتب‌سازی ماتریس</h2>

      <div className="result-card glass">
        <table className="result-table">
          <tbody>
            {matrix.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className="result-cell">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
