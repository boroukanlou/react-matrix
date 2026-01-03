import { useState } from "react";
import type { Dimensions } from "../types/matrix";
import { validateDimension } from "../utils/validation";

interface Props {
  onSubmit: (dimensions: Dimensions) => void;
}

export default function DimensionForm({ onSubmit }: Props) {
  const [m, setM] = useState("");
  const [n, setN] = useState("");
  const [errors, setErrors] = useState<{ m?: string; n?: string }>({});

  const handleSubmit = () => {
    const mError = validateDimension(m);
    const nError = validateDimension(n);

    setErrors({ m: mError ?? undefined, n: nError ?? undefined });

    if (mError || nError) return;

    onSubmit({
      m: Number(m),
      n: Number(n),
    });
  };

  return (
    <div className="step">
      <h2>تعریف ابعاد ماتریس</h2>

      <div className="form-group">
        <label>تعداد سطر</label>
        <input
          type="number"
          value={m}
          onChange={(e) => setM(e.target.value)}
          className={errors.m ? "error" : ""}
        />
        {errors.m && <div className="error-text">{errors.m}</div>}
      </div>

      <div className="form-group">
        <label>تعداد ستون</label>
        <input
          type="number"
          value={n}
          onChange={(e) => setN(e.target.value)}
          className={errors.n ? "error" : ""}
        />
        {errors.n && <div className="error-text">{errors.n}</div>}
      </div>

      <div className="form-actions">
        <button onClick={handleSubmit}>ادامه</button>
      </div>
    </div>
  );
}
