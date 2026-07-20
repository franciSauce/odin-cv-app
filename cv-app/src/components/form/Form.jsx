import './Form.css';
import { Icon } from '@mdi/react';

export default function Form({className, title, children, isActive, onClick, icon}) {
    return (
        <div className={`form ${className} ${isActive ? 'active' : ''}`}>
            <button className="form-header" onClick={onClick}>
                {icon && <Icon path={icon} size={1} />} {title}
            </button>
            <div className={isActive ? 'active': ''}>{children}</div>
        </div>
    );
}