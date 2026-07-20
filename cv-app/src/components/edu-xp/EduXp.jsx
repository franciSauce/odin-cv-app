import './EduXp.css';

export default function EduXp({eduXp}) {
    return (
        <div className="edu-xp">
            <h3>{eduXp.schoolName}</h3>
            <p><i>{eduXp.titleOfStudy}</i></p>
            <p>{eduXp.startDate} - {!(eduXp.startDate) ? '' : !(eduXp.endDate) ? 'Present' : eduXp.endDate}</p>
        </div>
    );
}