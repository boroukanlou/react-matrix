interface Props {
  currentStep: number;
}

const STEPS = ["تعریف ابعاد", "ورود ماتریس", "نتیجه مرتب‌سازی"];

export default function Stepper({ currentStep }: Props) {
  return (
    <div className="stepper">
      {STEPS.map((label, index) => {
        const status =
          index < currentStep
            ? "completed"
            : index === currentStep
            ? "active"
            : "";

        return (
          <div key={label} className="stepper-item">
            <div className={`stepper-circle ${status}`}>{index + 1}</div>
            <span className="stepper-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
