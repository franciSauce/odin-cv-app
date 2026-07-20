import './WorkXp.css';

export default function WorkXp({ workXp }) {
    const data = workXp ?? {};

    return (
        <div className="work-xp">
            <h3>{data.companyName}</h3>
            <p><i>{data.positionTitle}</i></p>
            <p>{data.startDate} - {!(data.startDate) ? '' : !(data.endDate) ? 'Present' : data.endDate}</p>
            <p>{data.responsibilities}</p>
        </div>
    );
}