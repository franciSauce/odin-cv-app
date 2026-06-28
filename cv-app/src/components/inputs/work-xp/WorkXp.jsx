import './WorkXp.css';
import Grp from '../grp/Grp';
import { Icon } from '@mdi/react';
import { mdiCloseCircleOutline } from '@mdi/js';

export default function InputWorkXp({workXp, onRemove, onClick, isActive, onChange}) {
    function handleInputChange(e) {
        const mapper = {
            'company-name': 'companyName',
            'position-title': 'positionTitle',
            'responsibilities': 'responsibilities',
            'start-date': 'startDate',
            'end-date': 'endDate',
        }
        const id = e.target.id;
        onChange({...workXp, [mapper[id]]: e.target.value});
    }

    return (
        <div className="work-xp-box" id={workXp.id}>
            <div className={`work-xp-card ${isActive && 'active'}`} onClick={onClick}>
                <div className="content">
                    <h3>{workXp.companyName}</h3>
                    <h4>{workXp.positionTitle}</h4>
                    <p>{workXp.startDate} {workXp.endDate && '-'} {workXp.endDate}</p>
                </div>
                <button onClick={onRemove}>
                    <Icon>
                        path={mdiCloseCircleOutline}
                        size={1}
                        color='#c9184a'
                    </Icon>
                </button>
            </div>
            <form className={`work-xp-form ${isActive && 'active'}`}>
                <Grp
                    type="text"
                    id="company-name"
                    placeholder="Company Name"
                    value={workXp.companyName}
                    onChange={handleInputChange}
                />
                <Grp
                    type="text"
                    id="position-title"
                    placeholder="Position Title"
                    value={workXp.positionTitle}
                    onChange={handleInputChange}
                />
                <Grp
                    type="date"
                    id="start-date"
                    placeholder="Start Date"
                    value={workXp.startDate}
                    onChange={handleInputChange}
                />
                <Grp
                    type="date"
                    id="end-date"
                    placeholder="End Date"
                    value={workXp.endDate}
                    onChange={handleInputChange}
                />
                <div>
                    <label htmlFor="responsibilities">Responsibilities</label>
                    <textarea
                        id="responsibilities"
                        placeholder="Responsibilities"
                        value={workXp.responsibilities}
                        onChange={handleInputChange}
                    />
                </div>
            </form>
        </div>
    );
}