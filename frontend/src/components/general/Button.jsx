import './general.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Button = ({ label, className, onClick, icon, type = 'button' }) => {
  return (
    <button type={type} className={className} onClick={onClick}>
      {icon ? <FontAwesomeIcon icon={icon} /> : null}
      {label}
    </button>
  );
};

export default Button;
