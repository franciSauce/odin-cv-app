import './Form.css';
import { Icon } from '@mdi/react';

export default function Form({className, title, children, isActive, onClick, icon}) {
    return (
        <form className={`form ${className} ${isActive && 'active'}`}>
            <h2 onClick={onClick}>
                {icon && <Icon path={icon} size={1} />} {title}
            </h2>
            <div className={isActive ? 'active': ''}>{children}</div>
        </form>
    );
}