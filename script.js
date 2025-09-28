
// NEET Journey - interactivity (saves to localStorage)
// Default syllabus contains 79 items (subject + topic)
const STORAGE_KEY = 'neet_journey_v2';
let store = { syllabus: [{"subject": "Physics", "topic": "Physical World & Measurement"}, {"subject": "Physics", "topic": "Units and Measurement"}, {"subject": "Physics", "topic": "Kinematics"}, {"subject": "Physics", "topic": "Laws of Motion"}, {"subject": "Physics", "topic": "Work, Energy and Power"}, {"subject": "Physics", "topic": "System of Particles & Rotational Motion"}, {"subject": "Physics", "topic": "Gravitation"}, {"subject": "Physics", "topic": "Properties of Bulk Matter"}, {"subject": "Physics", "topic": "Thermodynamics"}, {"subject": "Physics", "topic": "Kinetic Theory of Gases & Behaviour of Perfect Gases"}, {"subject": "Physics", "topic": "Oscillations and Waves"}, {"subject": "Physics", "topic": "Electrostatics"}, {"subject": "Physics", "topic": "Current Electricity"}, {"subject": "Physics", "topic": "Magnetic Effects of Current and Magnetism"}, {"subject": "Physics", "topic": "Electromagnetic Induction & Alternating Currents"}, {"subject": "Physics", "topic": "Electromagnetic Waves"}, {"subject": "Physics", "topic": "Optics (Ray and Wave Optics)"}, {"subject": "Physics", "topic": "Dual Nature of Radiation and Matter"}, {"subject": "Physics", "topic": "Atoms and Nuclei"}, {"subject": "Physics", "topic": "Electronic Devices"}, {"subject": "Physics", "topic": "Communication Systems"}, {"subject": "Chemistry", "topic": "Some Basic Concepts of Chemistry"}, {"subject": "Chemistry", "topic": "Structure of Atom"}, {"subject": "Chemistry", "topic": "Classification of Elements & Periodicity in Properties"}, {"subject": "Chemistry", "topic": "Chemical Bonding and Molecular Structure"}, {"subject": "Chemistry", "topic": "States of Matter: Gases and Liquids"}, {"subject": "Chemistry", "topic": "Thermodynamics (Chemical)"}, {"subject": "Chemistry", "topic": "Equilibrium (Chemical)"}, {"subject": "Chemistry", "topic": "Redox Reactions and Electrochemistry Basics"}, {"subject": "Chemistry", "topic": "Hydrogen and s-Block Elements"}, {"subject": "Chemistry", "topic": "p-Block Elements (Group 13\u201318 introduction)"}, {"subject": "Chemistry", "topic": "Organic Chemistry: Basic Principles & Techniques"}, {"subject": "Chemistry", "topic": "Hydrocarbons"}, {"subject": "Chemistry", "topic": "Environmental Chemistry"}, {"subject": "Chemistry", "topic": "Some Important Inorganic Compounds"}, {"subject": "Chemistry", "topic": "Solid State"}, {"subject": "Chemistry", "topic": "Solutions"}, {"subject": "Chemistry", "topic": "Electrochemistry (detailed)"}, {"subject": "Chemistry", "topic": "Chemical Kinetics"}, {"subject": "Chemistry", "topic": "Surface Chemistry"}, {"subject": "Chemistry", "topic": "General Principles and Processes of Isolation of Elements"}, {"subject": "Chemistry", "topic": "p-Block Elements (detailed study)"}, {"subject": "Chemistry", "topic": "d-Block and f-Block Elements"}, {"subject": "Chemistry", "topic": "Coordination Compounds"}, {"subject": "Chemistry", "topic": "Haloalkanes & Haloarenes"}, {"subject": "Chemistry", "topic": "Alcohols, Phenols & Ethers"}, {"subject": "Chemistry", "topic": "Aldehydes, Ketones & Carboxylic Acids"}, {"subject": "Chemistry", "topic": "Amines"}, {"subject": "Chemistry", "topic": "Biomolecules"}, {"subject": "Chemistry", "topic": "Polymers"}, {"subject": "Chemistry", "topic": "Chemistry in Everyday Life"}, {"subject": "Biology", "topic": "Diversity in the Living World"}, {"subject": "Biology", "topic": "Structural Organisation in Plants and Animals"}, {"subject": "Biology", "topic": "Cell: Structure and Function"}, {"subject": "Biology", "topic": "Biomolecules (Biology perspective)"}, {"subject": "Biology", "topic": "Plant Kingdom: Morphology & Anatomy"}, {"subject": "Biology", "topic": "Plant Physiology: Transport in Plants"}, {"subject": "Biology", "topic": "Plant Physiology: Photosynthesis"}, {"subject": "Biology", "topic": "Plant Physiology: Respiration & Growth"}, {"subject": "Biology", "topic": "Human Physiology: Digestive & Circulatory Systems"}, {"subject": "Biology", "topic": "Human Physiology: Excretory & Respiratory Systems"}, {"subject": "Biology", "topic": "Reproduction in Organisms"}, {"subject": "Biology", "topic": "Sexual Reproduction in Flowering Plants"}, {"subject": "Biology", "topic": "Human Reproduction"}, {"subject": "Biology", "topic": "Reproductive Health"}, {"subject": "Biology", "topic": "Principles of Inheritance & Variation"}, {"subject": "Biology", "topic": "Molecular Basis of Inheritance"}, {"subject": "Biology", "topic": "Evolution"}, {"subject": "Biology", "topic": "Human Health & Diseases"}, {"subject": "Biology", "topic": "Strategies for Enhancement in Food Production"}, {"subject": "Biology", "topic": "Microbes in Human Welfare"}, {"subject": "Biology", "topic": "Biotechnology: Principles and Processes"}, {"subject": "Biology", "topic": "Biotechnology and Its Applications"}, {"subject": "Biology", "topic": "Ecology: Organisms & Populations"}, {"subject": "Biology", "topic": "Ecosystem Structure and Energy Flow"}, {"subject": "Biology", "topic": "Biodiversity and Conservation"}, {"subject": "Biology", "topic": "Environmental Issues and Management"}, {"subject": "Biology", "topic": "Sustainable Development"}, {"subject": "Biology", "topic": "Human Impact on Environment"}], planner: [] };

// load/save
function load(){try{const raw = localStorage.getItem(STORAGE_KEY); if(raw) store = JSON.parse(raw); else save();}catch(e){console.error(e); save();}}
function save(){localStorage.setItem(STORAGE_KEY, JSON.stringify(store));}

// UI helpers
const syllBody = document.querySelector('#syll-table tbody');
const planBody = document.querySelector('#plan-table tbody');

function renderSyllabus(){
  syllBody.innerHTML = '';
  store.syllabus.forEach((s, i) => {
    const tr = document.createElement('tr');
    const tdTopic = document.createElement('td');
    tdTopic.innerHTML = '<div class="topic"><strong>' + s.subject + '</strong><div class="muted">' + s.topic + '</div></div>';
    const makeTick = (key) => {
      const td = document.createElement('td');
      const box = document.createElement('div');
      box.className = 'tick' + (s[key] ? ' done' : '');
      box.textContent = s[key] ? '✔' : '';
      box.onclick = () => { s[key] = !s[key]; save(); renderSyllabus(); };
      td.appendChild(box);
      return td;
    };
    if(typeof s.rev === 'undefined') s.rev = false;
    if(typeof s.q === 'undefined') s.q = false;
    if(typeof s.pyq === 'undefined') s.pyq = false;

    tr.appendChild(tdTopic);
    tr.appendChild(makeTick('rev'));
    tr.appendChild(makeTick('q'));
    tr.appendChild(makeTick('pyq'));
    syllBody.appendChild(tr);
  });
}

// Planner render
function renderPlanner(){
  planBody.innerHTML = '';
  store.planner.forEach((p, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><input type="date" value="${p.date||''}" data-i="${i}" class="planDate"/></td>
      <td><input value="${(p.todo||'').replaceAll('\n',' ')}" data-i="${i}" class="planTodo" style="width:100%"/></td>
      <td><input type="number" min="0" max="100" value="${p.done||0}" data-i="${i}" class="planDone"/></td>
      <td><button data-i="${i}" class="del">Delete</button></td>`;
    planBody.appendChild(tr);
  });

  document.querySelectorAll('.del').forEach(b => b.onclick = function(){ const i = this.dataset.i; store.planner.splice(i,1); save(); renderPlanner(); });
  document.querySelectorAll('.planDate').forEach(inp => inp.onchange = function(){ store.planner[this.dataset.i].date = this.value; save(); });
  document.querySelectorAll('.planTodo').forEach(inp => inp.oninput = function(){ store.planner[this.dataset.i].todo = this.value; save(); });
  document.querySelectorAll('.planDone').forEach(inp => inp.onchange = function(){ store.planner[this.dataset.i].done = this.value; save(); });
}

// Add new topic
document.getElementById('addTopic').onclick = () => {
  const txt = document.getElementById('newTopic').value.trim();
  if(!txt) return;
  let subject = 'Custom', topic = txt;
  if(txt.includes('-')){ const parts = txt.split('-'); subject = parts[0].trim(); topic = parts.slice(1).join('-').trim(); }
  store.syllabus.push({subject, topic, rev:false, q:false, pyq:false});
  document.getElementById('newTopic').value = '';
  save(); renderSyllabus();
};

// Planner add
document.getElementById('addPlan').onclick = () => {
  const d = document.getElementById('planDate').value;
  const t = document.getElementById('planTodo').value.trim();
  if(!d || !t) return alert('Pick date and write a todo');
  store.planner.push({date:d, todo:t, done:0});
  document.getElementById('planDate').value=''; document.getElementById('planTodo').value='';
  save(); renderPlanner();
};

// Settings: export/import/clear
document.getElementById('exportBtn').onclick = () => {
  const a = document.createElement('a');
  const data = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(store));
  a.href = data; a.download = 'neet_journey_export.json'; a.click();
};
document.getElementById('importBtn').onclick = () => { document.getElementById('importArea').style.display='block'; };
document.getElementById('cancelImport').onclick = () => { document.getElementById('importArea').style.display='none'; };
document.getElementById('doImport').onclick = () => {
  try { const j = JSON.parse(document.getElementById('importJson').value); store = j; save(); renderSyllabus(); renderPlanner(); document.getElementById('importArea').style.display='none'; alert('Imported'); }
  catch(e) { alert('Invalid JSON'); }
};
document.getElementById('clearBtn').onclick = () => { if(confirm('Clear all saved data?')) { localStorage.removeItem(STORAGE_KEY); store = { syllabus: [{"subject": "Physics", "topic": "Physical World & Measurement"}, {"subject": "Physics", "topic": "Units and Measurement"}, {"subject": "Physics", "topic": "Kinematics"}, {"subject": "Physics", "topic": "Laws of Motion"}, {"subject": "Physics", "topic": "Work, Energy and Power"}, {"subject": "Physics", "topic": "System of Particles & Rotational Motion"}, {"subject": "Physics", "topic": "Gravitation"}, {"subject": "Physics", "topic": "Properties of Bulk Matter"}, {"subject": "Physics", "topic": "Thermodynamics"}, {"subject": "Physics", "topic": "Kinetic Theory of Gases & Behaviour of Perfect Gases"}, {"subject": "Physics", "topic": "Oscillations and Waves"}, {"subject": "Physics", "topic": "Electrostatics"}, {"subject": "Physics", "topic": "Current Electricity"}, {"subject": "Physics", "topic": "Magnetic Effects of Current and Magnetism"}, {"subject": "Physics", "topic": "Electromagnetic Induction & Alternating Currents"}, {"subject": "Physics", "topic": "Electromagnetic Waves"}, {"subject": "Physics", "topic": "Optics (Ray and Wave Optics)"}, {"subject": "Physics", "topic": "Dual Nature of Radiation and Matter"}, {"subject": "Physics", "topic": "Atoms and Nuclei"}, {"subject": "Physics", "topic": "Electronic Devices"}, {"subject": "Physics", "topic": "Communication Systems"}, {"subject": "Chemistry", "topic": "Some Basic Concepts of Chemistry"}, {"subject": "Chemistry", "topic": "Structure of Atom"}, {"subject": "Chemistry", "topic": "Classification of Elements & Periodicity in Properties"}, {"subject": "Chemistry", "topic": "Chemical Bonding and Molecular Structure"}, {"subject": "Chemistry", "topic": "States of Matter: Gases and Liquids"}, {"subject": "Chemistry", "topic": "Thermodynamics (Chemical)"}, {"subject": "Chemistry", "topic": "Equilibrium (Chemical)"}, {"subject": "Chemistry", "topic": "Redox Reactions and Electrochemistry Basics"}, {"subject": "Chemistry", "topic": "Hydrogen and s-Block Elements"}, {"subject": "Chemistry", "topic": "p-Block Elements (Group 13\u201318 introduction)"}, {"subject": "Chemistry", "topic": "Organic Chemistry: Basic Principles & Techniques"}, {"subject": "Chemistry", "topic": "Hydrocarbons"}, {"subject": "Chemistry", "topic": "Environmental Chemistry"}, {"subject": "Chemistry", "topic": "Some Important Inorganic Compounds"}, {"subject": "Chemistry", "topic": "Solid State"}, {"subject": "Chemistry", "topic": "Solutions"}, {"subject": "Chemistry", "topic": "Electrochemistry (detailed)"}, {"subject": "Chemistry", "topic": "Chemical Kinetics"}, {"subject": "Chemistry", "topic": "Surface Chemistry"}, {"subject": "Chemistry", "topic": "General Principles and Processes of Isolation of Elements"}, {"subject": "Chemistry", "topic": "p-Block Elements (detailed study)"}, {"subject": "Chemistry", "topic": "d-Block and f-Block Elements"}, {"subject": "Chemistry", "topic": "Coordination Compounds"}, {"subject": "Chemistry", "topic": "Haloalkanes & Haloarenes"}, {"subject": "Chemistry", "topic": "Alcohols, Phenols & Ethers"}, {"subject": "Chemistry", "topic": "Aldehydes, Ketones & Carboxylic Acids"}, {"subject": "Chemistry", "topic": "Amines"}, {"subject": "Chemistry", "topic": "Biomolecules"}, {"subject": "Chemistry", "topic": "Polymers"}, {"subject": "Chemistry", "topic": "Chemistry in Everyday Life"}, {"subject": "Biology", "topic": "Diversity in the Living World"}, {"subject": "Biology", "topic": "Structural Organisation in Plants and Animals"}, {"subject": "Biology", "topic": "Cell: Structure and Function"}, {"subject": "Biology", "topic": "Biomolecules (Biology perspective)"}, {"subject": "Biology", "topic": "Plant Kingdom: Morphology & Anatomy"}, {"subject": "Biology", "topic": "Plant Physiology: Transport in Plants"}, {"subject": "Biology", "topic": "Plant Physiology: Photosynthesis"}, {"subject": "Biology", "topic": "Plant Physiology: Respiration & Growth"}, {"subject": "Biology", "topic": "Human Physiology: Digestive & Circulatory Systems"}, {"subject": "Biology", "topic": "Human Physiology: Excretory & Respiratory Systems"}, {"subject": "Biology", "topic": "Reproduction in Organisms"}, {"subject": "Biology", "topic": "Sexual Reproduction in Flowering Plants"}, {"subject": "Biology", "topic": "Human Reproduction"}, {"subject": "Biology", "topic": "Reproductive Health"}, {"subject": "Biology", "topic": "Principles of Inheritance & Variation"}, {"subject": "Biology", "topic": "Molecular Basis of Inheritance"}, {"subject": "Biology", "topic": "Evolution"}, {"subject": "Biology", "topic": "Human Health & Diseases"}, {"subject": "Biology", "topic": "Strategies for Enhancement in Food Production"}, {"subject": "Biology", "topic": "Microbes in Human Welfare"}, {"subject": "Biology", "topic": "Biotechnology: Principles and Processes"}, {"subject": "Biology", "topic": "Biotechnology and Its Applications"}, {"subject": "Biology", "topic": "Ecology: Organisms & Populations"}, {"subject": "Biology", "topic": "Ecosystem Structure and Energy Flow"}, {"subject": "Biology", "topic": "Biodiversity and Conservation"}, {"subject": "Biology", "topic": "Environmental Issues and Management"}, {"subject": "Biology", "topic": "Sustainable Development"}, {"subject": "Biology", "topic": "Human Impact on Environment"}], planner: [] }; save(); renderSyllabus(); renderPlanner(); } };

// Tabs
document.getElementById('tab-syllabus').onclick = () => switchTo('syll'); 
document.getElementById('tab-planner').onclick = () => switchTo('planner'); 
document.getElementById('tab-settings').onclick = () => switchTo('settings');
function switchTo(k){ document.querySelectorAll('.tab').forEach(t => t.classList.remove('active')); document.querySelectorAll('.page').forEach(p => p.style.display = 'none'); document.getElementById('tab-'+k).classList.add('active'); document.getElementById('page-'+k).style.display='block'; }

// init
window.addEventListener('load', () => { load(); renderSyllabus(); renderPlanner(); });
window.addEventListener('beforeunload', () => { save(); });
