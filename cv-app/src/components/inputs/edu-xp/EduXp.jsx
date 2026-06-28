import './EduXp.css';
import { Icon } from '@mdi/react';
import { mdiCloseCircleOutline } from '@mdi/js';
import Grp from '../grp/Grp';

export default function InputEduXp({eduXp, onRemove, onChange, isActive, onClick}) {
    function handleInputChange(e) {
        const mapper = {
            'school-name': 'schoolName',
            'title-of-study': 'titleOfStudy',
            'start-date': 'startDate',
            'end-date': 'endDate'
        }
        const id = e.target.id
        onChange({...eduXp, [mapper[id]]: e.target.value});
    }

    return (
        <div className="edu-xp-box" id={eduXp.id}>
            <div className={`edu-xp-card ${isActive && "active"}`} onClick={onClick}>
                <div className='content'>
                    <h3>{eduXp.schoolName}</h3>
                    <p>{eduXp.titleOfStudy}</p>
                    <p>{eduXp.startDate} {eduXp.endDate && '-'} {eduXp.endDate}</p>
                </div>
                <button onClick={onRemove}>
                    <Icon>
                        path={mdiCloseCircleOutline}
                        size={1}
                        color='#c9184a'
                    </Icon>
                </button>
            </div>
            <form className={`edu-xp-form ${isActive && "active"}`}>
                <Grp
                    type="text"
                    id="school-name"
                    placeholder="School Name"
                    value={eduXp.schoolName}
                    onChange={handleInputChange}
                />
                <Grp
                    type="text"
                    id="title-of-study"
                    placeholder="Title of Study"
                    value={eduXp.titleOfStudy}
                    onChange={handleInputChange}
                />
                <Grp
                    type="date"
                    id="start-date"
                    placeholder="Start Date"
                    value={eduXp.startDate}
                    onChange={handleInputChange}
                />
                <Grp
                    type="date"
                    id="end-date"
                    placeholder="End Date"
                    value={eduXp.endDate}
                    onChange={handleInputChange}
                />
            </form>
        </div>
    );
}
