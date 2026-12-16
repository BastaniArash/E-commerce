import type { ChangeEventHandler } from "react";

const TextArea = ({ label, placeholder, value, onChange }: { label?: string; placeholder?: string; value?: string; onChange?: ChangeEventHandler<HTMLTextAreaElement> }) => {
  return (
    <div className="flex flex-col w-full">
      {label && <label className="mb-2 text-gray-300">{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="text-[var(--color-black)] dark:text-[var(--color-white)] bg-[var(--color-white)] dark:bg-[var(--color-gray-textArea)] border border-[var(--color-gray-card)] rounded-md p-3  placeholder-gray-400 focus:outline-none focus:border-pink-500 resize-none min-h-[100px]"
      />
    </div>
  );
};

export default TextArea;
