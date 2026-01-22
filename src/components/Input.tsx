import React from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label &&
      <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      }
      <input
        className={`w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-blue-600 focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-gray-900 ${error ? 'border-red-500 bg-red-50' : ''} ${className}`}
        {...props} />

      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>);

}