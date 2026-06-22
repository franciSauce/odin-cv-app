import "./App.css"
import { useState } from "react"
import Icon from "@mdi/react"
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

 function App() {
  const doc = new jsPDF();

  const [generalInfo, setGeneralInfo] = useState(mockData.generalInfo);
  const [activeSections, setActiveSections] = useState([]);

  function handleInputGroupChange(e) {
    const mapper = {
      full-name: 'fullName', 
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

  const [educationalXp, setEducationalXp] = useState(mockData.educationalXp);
  const [activeEduXp, setActiveEduXp] = useState(null);

  function addEducationalExperience() {
    const newId = educationalXp.length === 0 ? 0 : educationalXp
    [educationalXp.length - 1].id + 1;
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

  function updateEducationalExperience(updatedXp) {
    setEducationalXp(educationalXp =>
      educationalXp.map(e => e.id === updatedXp.id ? updatedXp : e)
    );
  }

  function removeEducationalExperience(id) {setEducationalXp(educationalXp.filter(exp => exp.id !== id))};

  const [workingXp, setWorkingXp] = useState(mockData.workingXp);
  const [activeWorkXp, setActiveXp] = useState(null);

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

  function updateWorkingXp(updatedXp) {
    setWorkingXp(workingXp =>
      workingXp.map(e => e.id === updatedXp.id ? updatedXp : e)
    );
  }

  function removeWorkingXp(id) {setWorkingXp(workingXp.filter(
    exp => exp.id !== id))};
  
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
    
 }

