import React from 'react';
import { Send } from 'lucide-react';

interface ZoelInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
}

export const ZoelInput: React.FC<ZoelInputProps> = ({
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = 'Ask anything...'
}) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex items-center gap-2 rounded-full bg-[#14121F] border border-white/14 px-3.5 py-2"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="flex-1 bg-transparent border-none outline-none text-xs text-white placeholder:text-slate-500"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#D946EF] via-[#9333EA] to-[#6366F1] disabled:opacity-35 text-white flex items-center justify-center cursor-pointer"
      >
        <Send className="w-3.5 h-3.5" />
      </button>
    </form>
  );
};
