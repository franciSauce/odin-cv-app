import './WorkXp.css';

export default function WorkXp({xp}) {
    return (
        <div className="work-xp">
            <h3>{xp.companyName}</h3>
            <p><i>{xp.positionTitle}</i></p>
            <p>{xp.startDate} - {!(xp.startDate) ? '' : !(xp.endDate) ? 'Present' : xp.endDate}</p>
            <p>{xp.responsibilities}</p>
        </div>
    );
}