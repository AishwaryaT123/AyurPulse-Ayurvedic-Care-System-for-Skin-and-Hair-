import React from 'react';

export default function EditableField({ label, value, onChange, isArray = false, type = "text", rows = 3 }) {
  const handleChange = (e) => {
    let newValue = e.target.value;
    if (isArray) {
      // Convert comma-separated string back to array on change
      newValue = newValue.split(',').map(item => item.trim()).filter(item => item !== "");
    }
    onChange(newValue);
  };

  const displayValue = isArray && Array.isArray(value) ? value.join(', ') : value || '';

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
      {type === "textarea" || isArray ? (
        <textarea
          value={displayValue}
          onChange={handleChange}
          rows={rows}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
          placeholder={isArray ? "Comma separated values..." : `Enter ${label.toLowerCase()}...`}
        />
      ) : (
        <input
          type={type}
          value={displayValue}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
          placeholder={`Enter ${label.toLowerCase()}...`}
        />
      )}
    </div>
  );
}
