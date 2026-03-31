import React from 'react';
export default function ProfileForm({ 
  title, 
  fields, 
  onSubmit, 
  submitLabel = 'Save Changes',
  formData,
  onFieldChange 
}) {
  const renderField = (field) => {
    const value = formData?.[field.name] || '';
    
    switch (field.type) {
      case 'select':
        return (
          <select 
            className="form-select" 
            id={field.name} 
            name={field.name}
            value={value}
            onChange={(e) => onFieldChange?.(field.name, e.target.value)}
          >
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      
      case 'radio':
        return (
          <div className="d-flex gap-4 mt-1">
            {field.options?.map((opt) => (
              <div className="form-check" key={opt.value}>
                <input 
                  className="form-check-input" 
                  type="radio" 
                  name={field.name} 
                  id={`${field.name}_${opt.value}`}
                  value={opt.value}
                  checked={value === opt.value}
                  onChange={(e) => onFieldChange?.(field.name, e.target.value)}
                />
                <label className="form-check-label" htmlFor={`${field.name}_${opt.value}`}>
                  {opt.label}
                </label>
              </div>
            ))}
          </div>
        );
      
      case 'file':
        return (
          <input 
            className="form-control" 
            type="file" 
            id={field.name} 
            name={field.name}
            onChange={(e) => onFieldChange?.(field.name, e.target.files[0])}
          />
        );
      
      case 'date':
        return (
          <input 
            className="form-control" 
            type="date" 
            id={field.name} 
            name={field.name}
            value={value}
            onChange={(e) => onFieldChange?.(field.name, e.target.value)}
          />
        );
      
      case 'number':
        return (
          <input 
            className="form-control" 
            type="number" 
            id={field.name} 
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onFieldChange?.(field.name, e.target.value)}
          />
        );
      
      default:
        return (
          <input 
            className="form-control" 
            type={field.type || 'text'}
            id={field.name} 
            name={field.name}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => onFieldChange?.(field.name, e.target.value)}
          />
        );
    }
  };

  return (
    <div className="card shadow h-100">
      <div className="card-header py-3">
        <p className="text-primary m-0 fw-bold">{title}</p>
      </div>
      <div className="card-body">
        <form onSubmit={(e) => { e.preventDefault(); onSubmit?.(formData); }}>
          {fields.map((field, index) => (
            <div key={field.name || index} className={field.row ? 'row' : 'mb-3'}>
              {field.row ? (
                field.row.map((col, colIndex) => (
                  <div className="col" key={col.name || colIndex}>
                    <div className="mb-3">
                      <label className="form-label" htmlFor={col.name}>
                        <strong>{col.label}</strong>
                      </label>
                      {renderField(col)}
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <label className="form-label" htmlFor={field.name}>
                    <strong>{field.label}</strong>
                  </label>
                  {renderField(field)}
                </>
              )}
            </div>
          ))}
          <div className="mb-3">
            <button className="btn btn-primary btn-sm" type="submit">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}