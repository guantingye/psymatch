// src/hooks/useFormValidation.js

import { useState } from 'react';

export function useFormValidation(initialValues, validationRules) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (fieldName, value) => {
    const rules = validationRules[fieldName];
    if (!rules) return '';

    for (const rule of rules) {
      const error = rule(value, values);
      if (error) return error;
    }
    return '';
  };

  const handleChange = (name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validate(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validate(name, values[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    
    // 驗證所有欄位
    const newErrors = {};
    Object.keys(validationRules).forEach(fieldName => {
      const error = validate(fieldName, values[fieldName]);
      if (error) newErrors[fieldName] = error;
    });

    setErrors(newErrors);
    setTouched(Object.keys(validationRules).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    if (Object.keys(newErrors).length === 0) {
      onSubmit(values);
    }
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    setValues
  };
}

// 常用驗證規則
export const validators = {
  required: (message = '此欄位為必填') => (value) => {
    return !value || value.toString().trim() === '' ? message : '';
  },
  
  email: (message = '請輸入有效的 Email') => (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return value && !emailRegex.test(value) ? message : '';
  },
  
  minLength: (min, message) => (value) => {
    return value && value.length < min 
      ? message || `至少需要 ${min} 個字元` 
      : '';
  },
  
  maxLength: (max, message) => (value) => {
    return value && value.length > max 
      ? message || `最多 ${max} 個字元` 
      : '';
  },
  
  pattern: (regex, message) => (value) => {
    return value && !regex.test(value) ? message : '';
  },

  min: (minValue, message) => (value) => {
    return value && Number(value) < minValue
      ? message || `最小值為 ${minValue}`
      : '';
  },

  max: (maxValue, message) => (value) => {
    return value && Number(value) > maxValue
      ? message || `最大值為 ${maxValue}`
      : '';
  }
};