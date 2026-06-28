/* eslint-disable no-unexpected-multiline */
import "./App.css"
import { useState } from "react"
import { Icon } from "@mdi/react"
import Form from "./components/form/Form"
import Grp from "./components/inputs/grp/Grp"
import InputEduXp from "./components/inputs/edu-xp/EduXp"
import EduXp from "./components/edu-xp/EduXp"
import InputWorkXp from "./components/inputs/work-xp/WorkXp"
import WorkXp from "./components/work-xp/WorkXp"
import Skills from "./components/inputs/skills/Skills"
import { 
  mdiEmail, mdiPhone, mdiGithub,
  mdiLinkedin, mdiWeb, mdiDownload,
  mdiClose, mdiAccountCircle, mdiSchool,
  mdiBriefcase, mdiXml, mdiInformationOutline
 } from "@mdi/js"
 import jsPDF from "jspdf"
 import mockData from "./mockData.json"

 export default function App() {
  const doc = new jsPDF();

  const [generalInfo, setGeneralInfo] = useState(mockData.generalInfo);
  const [activeSections, setActiveSections] = useState([]);

  function handleInputGroupChange(e) {
    const mapper = {
      fullName: 'fullName', 
      email: 'email',
      phone: 'phone',
      github: 'github',
      linkedin: 'linkedin',
      portfolio: 'portfolio',
      profile: 'profile'
    };
    const id = e.target.id;
    setGeneralInfo({...generalInfo, [mapper[id]]:e.target.value})
  }
  // Educational Experience
  const [educationalXp, setEducationalXp] = useState(mockData.educationalXp);
  const [activeEduXp, setActiveEduXp] = useState(null);

  function addEducationExperience() {
    const newId = educationalXp.length === 0 ? 0 : educationalXp
    [educationalXp.length - 1].id + 1
    setEducationalXp([
      ...educationalXp,
      {
        id: newId,
        schoolName: '',
        titleOfStudy: '',
        startDate: '',
        endDate: '',
      }
    ]);
    setActiveEduXp(newId);
  }

  function updateEducationExperience(updatedXp) {
    setEducationalXp(educationalXp =>
      educationalXp.map(e => e.id === updatedXp.id ? updatedXp : e)
    );
  }

  function removeEducationExperience(id) {setEducationalXp(educationalXp.filter(exp => exp.id !== id))};

  // Working Experience
  const [workingXp, setWorkingXp] = useState(mockData.workingXp);
  const [activeWorkXp, setActiveWorkXp] = useState(null);

  function addWorkingExperience() {
    const newId = workingXp.length === 0 ? 0 : workingXp
    [workingXp.length - 1].id + 1;
    setWorkingXp([
      ...workingXp,
      {
        id: newId,
        companyName: '',
        positionTitle: '',
        responsibilities: '',
        startDate: '',
        endDate: '',
      }
    ]);
    setActiveWorkXp(newId)
  }

  function updateWorkingExperience(updatedXp) {
    setWorkingXp(workingXp =>
      workingXp.map(e => e.id === updatedXp.id ? updatedXp : e)
    );
  }

  function removeWorkingExperience(id) {setWorkingXp(workingXp.filter(
    exp => exp.id !== id))};

  // Technical Skills
  const [technicalSkills, setTechnicalSkills] = useState(mockData.technicalSkills);
  const [activeTechSkill, setActiveTechSkill] = useState(null);

  function addTechnicalSkills() {
    const newId = technicalSkills.length === 0 ? 0 : technicalSkills[technicalSkills.length - 1].id + 1;
    const input = document.querySelector('#input-skill-set');
    const newName = input.value;
    if (!input.value) return;
    input.value = '';
    setTechnicalSkills([
      ...technicalSkills,
      {
        id: newId,
        name: newName,
        list: []
      }
    ])
  }

  function updateTechnicalSkills(updatedSkill) {
    setTechnicalSkills(prevSet =>
      prevSet.map(skill => skill.id === updatedSkill.id ? updatedSkill : skill)
    );
  }

  function removeTechnicalSkills(id) {setTechnicalSkills(technicalSkills.filter(skills => skills.id !== id))};

  // Other Skills
  const [otherSkills, setOtherSkills] = useState(mockData.otherSkills);
  const [activeOtherSkill, setActiveOtherSkill] = useState(null);

  function addOtherSkills() {
    const newId = otherSkills.length === 0 ? 0 : otherSkills[otherSkills.length - 1].id + 1;
    const input = document.querySelector("#input-other-skill-set");
    const newName = input.value;
    if (!input.value) return;
    input.value = '';
    setOtherSkills([
      ...otherSkills,
      {
        id: newId,
        name: newName,
        list: [],
      },
    ])
    console.log('otherSkills after add:', [...otherSkills, { id: newId, name: newName, list: [] }]);
  }

  function updateOtherSkills(updatedSkill) {
    setOtherSkills(prevSet => 
      prevSet.map(skill => skill.id === updatedSkill.id ? updatedSkill : skill)
    );
  }

  function removeOtherSkills(id) {setOtherSkills(otherSkills.filter(skills => skills.id !== id))};

  const [preview, setPreview] = useState(false);

  return (
    <div>
      <header>
        <h1>C.V Application</h1>
      </header>
      <section className="form">
        <Form
          className='general-info'
          title='General Information'
          icon={mdiAccountCircle}
          isActive={activeSections.includes(1)}
          onClick={() => setActiveSections(
            activeSections.includes(1) ? 
              activeSections.filter(section => section !== 1) : 
              [...activeSections, 1]
          )}
        >
          <Grp
            id="full-name" type="text" label="Full Name" 
            value={generalInfo.fullName} onChange={handleInputGroupChange}>
          </Grp>
          <Grp
            id="email" type="email" label="Email" 
            value={generalInfo.email} onChange={handleInputGroupChange}>
          </Grp>
          <Grp
            id="phone" type="tel" label="Phone Number"
            value={generalInfo.phone} onChange={handleInputGroupChange}>
          </Grp>
          <Grp
            id="github" type="text" label="GitHub"
            value={generalInfo.github} onChange={handleInputGroupChange}>
          </Grp>
          <Grp
            id="linkedin" type="text" label="LinkedIn"
            value={generalInfo.linkedin} onChange={handleInputGroupChange}>
          </Grp>
          <Grp
            id="portfolio" type="text" label="Portfolio"
            value={generalInfo.portfolio} onChange={handleInputGroupChange}>
          </Grp>
          <div className="input-group">
            <label htmlFor="profile">Profile</label>
            <textarea 
              id="profile" 
              value={generalInfo.profile} onChange={handleInputGroupChange}>
            </textarea>
          </div>
        </Form>

        {/* Educational Experience */}
        <Form
          className='educational-exp' 
          title='Educational Experience'
          icon={mdiSchool}
          isActive={activeSections.includes(2)}
          onClick={() => setActiveSections(
            activeSections.includes(2) ? 
              activeSections.filter(section => section !== 2) : 
              [...activeSections, 2]
          )}
          >
            {educationalXp.map(exp =>
              <InputEduXp
                key={exp.id} eduXp={exp}
                isActive={activeEduXp === exp.id}
                onClick={() => {activeEduXp === exp.id ? setActiveEduXp(null) : setActiveEduXp(exp.id)}}
                onChange={updateEducationExperience}
                onRemove={() => removeEducationExperience(exp.id)}>
              </InputEduXp>
            )}
            <button onClick={addEducationExperience}>Add Experience</button>
        </Form>

        {/* Work Experience */}
        <Form
          className='work-exp'
          title='Work Experience'
          icon={mdiBriefcase}
          isActive={activeSections.includes(3)}
          onClick={() => setActiveSections(
            activeSections.includes(3) ? 
              activeSections.filter(section => section !== 3) : 
              [...activeSections, 3]
          )}
          >
            {workingXp.map(exp =>
              <InputWorkXp
                key={exp.id} workExp={exp}
                isActive={exp.id === activeWorkXp}
                onClick={() => {activeWorkXp === exp.id ? setActiveWorkXp(null) : setActiveWorkXp(exp.id)}}
                onChange={updateWorkingExperience}
                onRemove={() => removeWorkingExperience(exp.id)}>
              </InputWorkXp>
            )}
            <button onClick={addWorkingExperience}>Add Experience</button>
          </Form>

          {/* Technical Skills */}
          <Form
            className='technical-skills'
            title='Technical Skills'
            icon={mdiXml}
            isActive={activeSections.includes(4)}
            onClick={() => setActiveSections(
            activeSections.includes(4) ? 
              activeSections.filter(section => section !== 4) : 
              [...activeSections, 4]
          )}
          >
           {technicalSkills.map(skill =>
              <Skills
                className='tech-skills-container'
                key={skill.id} receivedSkill={skill} 
                updateSkills={updateTechnicalSkills}
                onRemove={() => removeTechnicalSkills(skill.id)}
                isActive={activeTechSkill === skill.id}
                toggleActive={() => {
                  activeTechSkill === skill.id ? setActiveTechSkill(null) : setActiveTechSkill(skill.id);
              }}> 
              </Skills>
           )} 
           <div className="actions">
              <input type="text" id='input-skill-set'/>
              <button onClick={() => addTechnicalSkills()}>Add More</button>
           </div>
          </Form>

          {/* Other Skills */}
          <Form
            className='other-skills'
            title='Additional Information'
            icon={mdiInformationOutline}
            isActive={activeSections.includes(5)}
            onClick={() => setActiveSections(
              activeSections.includes(5) ? 
               activeSections.filter(section => section !== 5) : 
                [...activeSections, 5]
          )}
          >
            {otherSkills.map(skill =>
              <Skills
                className='other-skills-container'
                key={skill.id} receivedSkill={skill}
                updateSkills={updateOtherSkills}
                onRemove={() => removeOtherSkills(skill.id)}
                isActive={activeOtherSkill === skill.id}
                toggleActive={() => {
                  activeOtherSkill === skill.id ? setActiveOtherSkill(null) : setActiveOtherSkill(skill.id);
              }}>
              </Skills>
            )}
            <div className="actions">
                <input type="text" id='input-other-skill-set'/>
                <button onClick={() => addOtherSkills()}>Add More</button>  
            </div>
          </Form>
          <div className="form-actions">
            <button onClick={() => {preview ? setPreview(false) : setPreview(true)}}>Show Preview</button>
          </div>
      </section>
      <section>
        <div className="curriculum-page">
          <h1 className="full-name">{generalInfo.fullName}</h1>
          <section className="general-info">
            {generalInfo.email && <p className='email'><Icon path={mdiEmail} size={0.5}/>{generalInfo.email}</p>}
            {generalInfo.phone && <p className='phone'><Icon path={mdiPhone} size={0.5}/>{generalInfo.phone}</p>}
            {generalInfo.github && <a href={generalInfo.github} target="_blank" rel="noopener noreferrer"><Icon path={mdiGithub} size={0.5}/>GitHub</a>}
            {generalInfo.linkedin && <a href={generalInfo.linkedin} target="_blank" rel="noopener noreferrer"><Icon path={mdiLinkedin} size={0.5}/>LinkedIn</a>}
            {generalInfo.portfolio && <a href={generalInfo.portfolio} target="_blank" rel="noopener noreferrer"><Icon path={mdiWeb} size={0.5}/>Portfolio</a>}
          </section>
          <h2>Profile</h2>
          <section className="profile">
            {generalInfo.profile && <p className='profile'>{generalInfo.profile}</p>}
          </section>
          {educationalXp.length > 0 && <h2>Educational Experience</h2>}
          <section className="educational-exp">
            {educationalXp.map(exp => <EduXp key={exp.id} exp={exp}/>)}
          </section>
          {workingXp.length > 0 && <h2>Working Experience</h2>}
          <section className='working-exp'>
            {workingXp.map(exp => <WorkXp key={exp.id} exp={exp}/>)}
          </section>
          {technicalSkills.length > 0 && <h2>Technical Skills</h2>}
          <section className='technical-skills'>
            <ul>
              {technicalSkills.map(skill => <li key={skill.id}><b>{skill.name}</b>: {skill.list.join(', ')}</li>)}
            </ul>
          </section>
          {otherSkills.length > 0 && <h2>Additional Information</h2>}
          <section className='other-skills'>
            <ul>
              {otherSkills.map(skill => <li key={skill.id}><b>{skill.name}</b>: {skill.list.join(', ')}</li>)}
            </ul>
          </section>
        </div>
        <div className="actions">
          <button className='download' onClick={
              () => {
                doc.html(document.querySelector('.curriculum-page'), {
                  callback: function (doc) {
                    if (doc.getNumberOfPages() > 1) doc.deletePage(doc.getNumberOfPages());
                    doc.save('cv.pdf');
                  },
                  width: doc.internal.pageSize.getWidth(),
                  windowWidth: document.querySelector('.curriculum-page').scrollWidth
                });
              }
            }><Icon path={mdiDownload} size={1} color='white'/></button>
            <button className='close' onClick={() => setPreview(false)}>
               <Icon path={mdiClose} size={1} color='white'/>
            </button>
        </div>
      </section>
    </div>
  ) 
 }
 

