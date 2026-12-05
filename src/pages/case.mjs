import { icon } from '../art/icons.mjs';
import { DOMAINS } from '../data/tool.mjs';
import { SITE } from '../layout.mjs';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// A case example written for this site to show the form in use. One entry for each of the 22 prompts,
// in the order of src/data/tool.mjs. The build stops if the counts stop matching.
const CASE = {
  ac: [
    'Pulse 104. Temperature 37.4°C. Blood pressure, oxygen saturation and respiratory rate are close to her readings on admission. Margaret is awake and easily distracted.',
    '6.8 mmol/L.',
    'They were sent in the emergency department overnight. The results are back, and Sam flags them for the doctor.',
    'A bladder scan after Margaret has passed urine shows 620 ml. The chart shows that her bowels last opened four days ago. Sam escalates both.',
    'Her water jug is full. The fluid chart shows 150 ml since admission.',
    'Breakfast is untouched. Sam asks for help at lunch and starts a food chart.',
    'Margaret has no cough, no urinary symptoms and no wound. Sam finds nothing that points to infection, and does not send a urine test because of the delirium alone. She tells the doctor what she looked for.',
    'Margaret winces when she moves her left shoulder, which is bruised from the fall. Sam records the pain as moderate. Pain relief is prescribed as needed and none has been given since admission, so Sam gives a dose.',
    'It has not been done. Sam sees that a sleeping tablet was given at 23:00, which Margaret does not take at home. She raises it with the doctor and the ward pharmacist.',
  ],
  pe: [
    'Sam asks: “How are you feeling? Is anything bothering you?” Margaret says she has to get home because the children will be back from school. She keeps pulling at the blanket and looking at the door. Sam scores the QDAT as 2.',
    'The night staff recorded that Margaret tried to get out of bed twice at about 05:00. Sam notes when it happened and what Margaret said she wanted: the toilet.',
    'Sam sits down beside the bed, says her own name, and tells Margaret where she is and why. She says it again twenty minutes later.',
    'Margaret’s bed is beside the doors to the corridor, where trolleys pass. No single room is free. Sam closes the doors, and the nurse in charge agrees that Margaret will not be moved to another ward tonight.',
    'Her hearing aids are in a bag in the locker, and one battery is flat. Sam replaces it. Her glasses are at home.',
    'Sam phones Margaret’s daughter, Fiona. Fiona says her mother was doing the crossword and managing her own tablets on Sunday. She will visit at two o’clock and bring the glasses.',
  ],
  tr: [
    'Margaret fell at home and has tried to get out of bed alone. Sam follows the ward falls plan: the bed at its lowest, the call bell in reach, and help offered to the toilet at regular times.',
    'Oxygen is not needed. Sam offers a drink each time she passes, and asks the doctor whether Margaret needs fluids through a drip.',
    'Sam writes in the record: “? delirium. 4AT 7 at 10:20.”',
    'At 11:15 Sam gives the doctor the score and her findings: retention, constipation, pain, very little to drink, a new sleeping tablet, and a distress score of 2.',
    'On the phone, Sam tells Fiona that the team think Margaret may have delirium, which is sudden confusion caused by illness, and that a doctor is assessing her.',
    'When Fiona arrives, Sam gives her the ward’s delirium leaflet and goes through the first page with her.',
    'At the 13:00 team meeting, Sam, the doctor, the pharmacist and the physiotherapist agree who does what next.',
  ],
};
for (const d of DOMAINS) if (CASE[d.id].length !== d.items.length) throw new Error(`Case example: ${d.id} has ${CASE[d.id].length} entries for ${d.items.length} prompts`);

export default {
  key: 'case', path: 'first-four-hours.html', title: "The first four hours after a positive 4AT: a case example",
  description: "A case example of the nursing response to delirium: one nurse, one patient and all 22 ACE-T prompts, from a positive 4AT to a shared plan in four hours.",
  modified: '2026-12-05',
  body: () => `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">A case example</p>
    <h1>The first four hours after a positive delirium screen</h1>
    <p class="lede">One nurse, one patient and the ACE-T form, from a positive 4AT to a plan shared with the team and the family. The example shows all 22 prompts in use, and how the three domains run at the same time.</p>
    <ul class="toc" aria-label="On this page">
      <li><a href="#then-what">The gap after the screen</a></li>
      ${DOMAINS.map(d => `<li><a href="#${d.id}" data-d="${d.id}"><span class="dot"></span>${d.letter} · ${d.name}</a></li>`).join('')}
      <li><a href="#four-hours-on">Four hours on</a></li>
    </ul>
    <p class="note">This case example was written to show how the form is used. The pilot of ACE-T did not measure patient outcomes. <a href="story.html#results">Read what the pilot found</a>.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:0" aria-labelledby="then-what-h">
  <div class="wrap">
    <div class="grid-2" id="then-what" style="align-items:start">
      <div class="card">
        <p class="case-time">10:20</p>
        <h2 id="then-what-h" style="font-size:1.6rem">The screen is positive</h2>
        <p>Margaret is 84. She came into a medical ward overnight after a fall at home. Her nurse, Sam, finds her confused and easily distracted, and does a 4AT.</p>
        <p>The score is 7. A score of 4 or more means possible delirium.</p>
        <p class="mb-0">Sam tells the nurse in charge and asks the ward doctor to assess Margaret. Nothing in the observations needs an emergency call. If it had, Sam would have escalated at once.</p>
      </div>
      <div class="card">
        <p class="case-time">The gap</p>
        <h2 style="font-size:1.6rem">What happens next is often not written down</h2>
        <p>Tools for detecting delirium are well established. Guidelines describe treatment as a package of actions, but most do not say who does what. The few that do still leave out the order and timing of nursing actions in the hours after a positive screen.</p>
        <p>Studies have found gaps in escalation and action after positive screens. Detecting delirium does not ensure that it is documented or escalated.</p>
        <p class="mb-0">ACE-T was written to fill that gap for nurses. Sam takes the one-page form from the folder and starts all three domains. <a href="why-ace-t.html">Why ACE-T was developed</a>.</p>
      </div>
    </div>

    ${DOMAINS.map(d => `
    <section class="domain-section" id="${d.id}" data-d="${d.id}" aria-labelledby="${d.id}-h">
      <div class="domain-head">
        <span class="domain-letter" aria-hidden="true">${d.letter}</span>
        <div>
          <h2 id="${d.id}-h">${d.name}</h2>
          <p>${d.question}</p>
        </div>
      </div>
      <ol class="items">
        ${d.items.map((it, i) => `<li class="item"><div><h3>${esc(it.t)}</h3><p>${CASE[d.id][i]}</p></div></li>`).join('\n        ')}
      </ol>
    </section>`).join('')}

    <section class="domain-section" id="four-hours-on" aria-labelledby="four-hours-on-h">
      <h2 id="four-hours-on-h">Four hours on</h2>
      <div class="grid-2" style="align-items:start">
        <div class="card">
          <p class="case-time">11:40</p>
          <h3>The doctor’s assessment</h3>
          <p class="mb-0">The doctor examines Margaret and confirms delirium. Sam’s findings are already in the record, so the doctor starts from them. At the 13:00 meeting the team agree a plan for the retention, the constipation, the pain and the sleeping tablet.</p>
        </div>
        <div class="card">
          <p class="case-time">14:20</p>
          <h3>What has been done</h3>
          <p>Each prompt that applied has been completed, started or escalated. “Delirium” is written in the record with the 4AT score. The team know, and so does Fiona, who is sitting with her mother.</p>
          <p class="mb-0">Two things are outstanding. Sam hands them over: repeat the distress score this evening, and check that the pharmacist’s review has happened.</p>
        </div>
      </div>
      <div class="card mt-2">
        <h3>What the example shows</h3>
        <ul class="tick-list" style="--d-tint: var(--brand-tint)">
          <li>The three domains ran at the same time. Sam did not finish one before starting the next.</li>
          <li>Sam did not diagnose the cause or order tests outside her role. She looked, recorded what she found and escalated it.</li>
          <li>The person’s experience was part of the response from the first minutes: distress, hearing aids, glasses and family.</li>
          <li>Delirium was written down and the team and the family were told. In the pilot, delirium was documented more often after <span class="nobr">ACE-T</span> was introduced at all three hospitals.</li>
          <li>In this example every prompt applied. With another patient some will not, and the nurse uses judgement about which to act on.</li>
          <li>Care continues after four hours. The form records what was found, what was done and what is still to do.</li>
        </ul>
        <p class="muted mt-1 mb-0" style="font-size:.93rem">The pilot described staff views and what was written in the notes. It did not test whether ACE-T changes what happens to patients, or whether actions were completed within four hours. <a href="story.html#results">Results and limits</a>.</p>
      </div>
    </section>

    <div class="band mt-3">
      <div>
        <h2>Use ACE-T with your next patient</h2>
        <p>Print the one-page form, or watch every prompt explained in under five minutes. ACE-T is free to use under CC BY 4.0.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-secondary" href="downloads.html">${icon('download')}Download ACE-T</a>
        <a class="btn btn-outline" href="walkthrough.html">${icon('play')}Watch the walkthrough</a>
      </div>
    </div>
  </div>
</section>
`,
};
