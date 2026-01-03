export function validateDimension(value: string): string | null {
  const num = Number(value);

  if (value.trim() === "") {
    return "وارد کردن مقدار الزامی است";
  }

  if (Number.isNaN(num)) {
    return "مقدار وارد شده باید عدد باشد";
  }

  if (num < 3) {
    return "عدد باید بزرگتر از 3 باشد";
  }

  if (num % 2 === 0) {
    return "عدد باید فرد باشد";
  }

  if (num > 15) {
    return "برای حفظ خوانایی در این نسخه آزمایشی، حداکثر مقدار مجاز 15 است";
  }

  return null;
}
