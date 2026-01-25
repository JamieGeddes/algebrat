import { useState, useRef, useEffect } from "react";

interface AnswerInputProps {
  onSubmit: (answer: number) => void;
  disabled: boolean;
  clearTrigger: number;
}

export function AnswerInput({
  onSubmit,
  disabled,
  clearTrigger,
}: AnswerInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue("");
    inputRef.current?.focus();
  }, [clearTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(value, 10);
    if (!isNaN(num)) {
      onSubmit(num);
    }
  };

  return (
    <form className="answer-input" onSubmit={handleSubmit}>
      <label htmlFor="answer-field" className="visually-hidden">
        Your answer for x
      </label>
      <input
        ref={inputRef}
        id="answer-field"
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="x = ?"
        disabled={disabled}
        autoFocus
      />
      <button type="submit" disabled={disabled || value === ""}>
        Check Answer
      </button>
    </form>
  );
}
