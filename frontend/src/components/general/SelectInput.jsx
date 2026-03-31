import './general.css';

const SelectInput = ({ label, options, className, value, setValue }) => {
  const handleSelect = (event) => {
    setValue(event.target.value);
  };

  return (
    <>
      {label && <label>{label}</label>}
      <select className={className} value={value} onChange={handleSelect}>
        <option value="">-- Sort --</option>
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </>
  );
};

export default SelectInput;
