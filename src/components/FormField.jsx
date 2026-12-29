import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FormField = ({
  labelName,
  placeholder,
  inputType,
  isTextArea,
  isSelect,
  options,
  value,
  handleChange,
  locked,
}) => (
  <label className="flex min-w-0 flex-col gap-2">
    {labelName && <span className="text-sm font-medium">{labelName}</span>}
    {isTextArea ? (
      <textarea
        required
        value={value}
        onChange={handleChange}
        rows={6}
        placeholder={placeholder}
        className="field py-2"
      />
    ) : isSelect ? (
      <span className="relative">
        <select
          required
          value={value}
          onChange={handleChange}
          className="field h-11 appearance-none pr-10"
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3.5 text-muted-foreground"
        />
      </span>
    ) : (
      // A locked field stays `required` instead of `readOnly`, because read-only
      // inputs skip validation and the form must not submit without a wallet.
      <input
        required
        value={value}
        onChange={handleChange}
        type={inputType}
        step="0.1"
        placeholder={placeholder}
        aria-readonly={locked || undefined}
        className={cn("field h-11", locked && "bg-muted text-muted-foreground")}
      />
    )}
  </label>
);

export default FormField;
