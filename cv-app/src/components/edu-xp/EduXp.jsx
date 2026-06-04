import './EduXp.css';

export default function EduXp({xp}) {
    return (
        <div className="edu-xp">
            <h3>{xp.schoolName}</h3>
            <p><i>{xp.titleOfStudy}</i></p>
            <p>{xp.startDate} - {!(xp.startDate) ? '' : !(xp.endDate) ? 'Present' : xp.endDate}</p>
        </div>
    );
}