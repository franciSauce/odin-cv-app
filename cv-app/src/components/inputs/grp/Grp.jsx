import './Grp.css';

export default function Grp({id, type, label, value, onChange}) {
    return (
        <div className='grp'>
            <label htmlFor={id}>{label}</label>
            <input type={type} id={id} value={value} onChange={onChange}/>
        </div>
    );
}