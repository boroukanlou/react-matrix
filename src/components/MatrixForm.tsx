import { useState } from "react";
import type { Dimensions, Matrix } from "../types/matrix";

interface Props {
  dimensions: Dimensions;
  onSubmit: (matrix: Matrix) => void;
}

function createMatrix<T>(m: number, n: number, value: T): T[][] {
  return Array.from({ length: m }, () =>
    Array.from({ length: n }, () => value)
  );
}

export default function MatrixForm({ dimensions, onSubmit }: Props) {
  const { m, n } = dimensions;

  const [values, setValues] = useState<string[][]>(() =>
    createMatrix(m, n, "")
  );
  const [errors, setErrors] = useState<boolean[][]>(() =>
    createMatrix(m, n, false)
  );

  const handleChange = (r: number, c: number, value: string) => {
    setValues((prev) =>
      prev.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? value : cell)) : row
      )
    );
  };

  const validate = () => {
    let valid = true;
    const nextErrors = values.map((row) =>
      row.map((cell) => {
        const isError = cell === "" || isNaN(Number(cell));
        if (isError) valid = false;
        return isError;
      })
    );
    setErrors(nextErrors);
    return valid;
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit(values.map((r) => r.map(Number)));
  };

  return (
    <div className="step">
      <h2>ورود مقادیر ماتریس</h2>

      <div className="table-wrapper">
        <table>
          <tbody>
            {values.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c}>
                    <input
                      type="number"
                      value={cell}
                      className={errors[r][c] ? "error" : ""}
                      onChange={(e) => handleChange(r, c, e.target.value)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="form-actions">
        <button onClick={submit} style={{ marginTop: 16 }}>
          ثبت ماتریس
        </button>
      </div>

      {errors.flat().some(Boolean) && (
        <div className="footer-error">
          لطفاً تمام خانه‌ها را با عدد معتبر پر کنید
        </div>
      )}
    </div>
  );
}
