import { icon } from '../art/icons.mjs';
import { SITE } from '../layout.mjs';

// Questions and answers. Every answer follows the ACE-T paper (medRxiv 2026.11.08.26367532) or wording
// already on this site. See CONTENT-NOTES.md before changing any of them.
const GROUPS = [
  {
    id: 'about', name: 'About ACE-T',
    items: [
      { id: 'what-is-ace-t', q: 'What is ACE-T?',
        a: `<p>ACE-T is a one-page nursing tool for the first hours after a positive delirium screen. It has 22 prompts in three domains: Acute Triggers, Patient Experience and Treatment.</p><p>The prompts help a nurse look for problems that may be causing the delirium, attend to how the person is feeling, document delirium, and tell the clinical team and the family. <a href="tool.html">Read all 22 prompts</a>.</p>` },
      { id: 'name', q: 'What does ACE-T stand for?',
        a: `<p>The name comes from the three domains: <strong>AC</strong>ute triggers, patient <strong>E</strong>xperience and <strong>T</strong>reatment.</p>` },
      { id: 'who-for', q: 'Who is ACE-T for?',
        a: `<p>ACE-T was written for nurses, working with the wider clinical team. In many health systems nurses carry out most delirium screening, so they are present when a screen is positive and can respond promptly.</p><p>ACE-T supports a team response. It does not ask nurses to manage delirium alone.</p>` },
      { id: 'when', q: 'When should ACE-T be used?',
        a: `<p>Start ACE-T after a positive delirium screen, or when delirium is suspected clinically. A positive screen means a 4AT score of 4 or more, or a positive result on the screening tool your service uses.</p><p>Arrange clinical assessment as well. ACE-T runs alongside it.</p>` },
      { id: 'after-a-positive-4at', q: 'What should a nurse do after a positive 4AT?',
        a: `<p>A 4AT score of 4 or more means possible delirium, and the person needs clinical assessment. ACE-T sets out the nursing actions to start at the same time.</p><ul><li><strong>Acute Triggers.</strong> Check observations and blood glucose. Check that routine blood tests have been sent. Assess for urinary retention, constipation, hydration, nutrition, infection and pain. Check whether a medication review has been done.</li><li><strong>Patient Experience.</strong> Check for distress and agitation. Reassure and reorientate. Consider the environment. Find glasses and hearing aids. Consider involving relatives, friends or carers.</li><li><strong>Treatment.</strong> Consider falls risk and immediate support such as fluids or oxygen. Document “delirium” or “? delirium” with the score. Tell the clinical team and the family. Offer a delirium leaflet. Discuss the plan with the team.</li></ul><p>Aim to complete, start or escalate what applies within four hours. Act on urgent concerns immediately. <a href="first-four-hours.html">Follow a case example through the four hours</a>. The 4AT website has more on <a href="https://www.the4at.com/after-a-positive-4at" rel="noopener">what to do after a positive 4AT</a>.</p>` },
      { id: 'checklist', q: 'Is ACE-T a checklist? Does every prompt have to be done?',
        a: `<p>ACE-T is a set of prompts on one page. The form has a tick box for each prompt, so it can be used like a checklist.</p><p>It does not instruct you to do every item for every patient. Use your professional judgement about which prompts apply, what should be added and what is unnecessary.</p>` },
      { id: 'diagnosis', q: 'Does ACE-T diagnose delirium?',
        a: `<p>No. ACE-T follows a positive screen or clinical suspicion. A positive screen needs clinical assessment before delirium is confirmed.</p><p>Diagnosing the cause, ordering investigations outside local policy and prescribing stay with the team members whose role covers them.</p>` },
      { id: 'time-bundle', q: 'Does ACE-T replace our delirium pathway or the TIME bundle?',
        a: `<p>No. ACE-T covers the nursing part of the first hours. TIME (Triggers, Investigations, Management and Engagement) and other local pathways cover the response of the whole clinical team. A ward can use ACE-T with either.</p><p>The first draft of ACE-T drew on the structure and content of TIME. <a href="why-ace-t.html#time-bundle">ACE-T and the TIME bundle</a>.</p>` },
      { id: 'prevention', q: 'Is ACE-T for preventing delirium?',
        a: `<p>No. ACE-T is for the treatment of delirium after it has been detected. It is not a prevention programme.</p>` },
    ],
  },
  {
    id: 'using', name: 'Using ACE-T',
    items: [
      { id: 'four-hours', q: 'Why four hours?',
        a: `<p>Staff who reviewed the first version suggested different timescales. The authors then set four hours as a practical target for completing, starting or escalating the actions that apply.</p><p>Four hours is not a safety threshold, and the pilot did not test whether the target was met. It does not mean waiting. Act on urgent concerns immediately.</p>` },
      { id: 'other-tools', q: 'Can ACE-T be used with a screening tool other than the 4AT?',
        a: `<p>Yes. Use it after a positive result on whichever tool your service uses, and record that score. In the pilot, Stanford used ACE-T after a positive Confusion Assessment Method (CAM) screen, and Frankfurt used it after a positive 4AT.</p>` },
      { id: 'qdat', q: 'What is the QDAT?',
        a: `<p>The Quick Distress Assessment Tool (QDAT) is a brief distress score with four levels, from 0 to 3. The nurse observes the patient and asks: “How are you feeling? Is anything bothering you?”</p><p>Using the QDAT is optional. It comes from McCartney and colleagues, Age and Ageing 2025. <a href="tool.html#qdat">See the four levels</a>.</p>` },
      { id: 'electronic-record', q: 'Can ACE-T be built into an electronic record?',
        a: `<p>Yes. The licence allows it, and the Frankfurt pilot team recorded ACE-T actions electronically.</p><p>Staff who reviewed the tool asked for it to fit with existing documentation, so that nothing is charted twice. Electronic versions have not yet been formally tested.</p>` },
      { id: 'settings', q: 'Can ACE-T be used in the emergency department, surgical wards, intensive care or care homes?',
        a: `<p>ACE-T has been piloted in three settings: geriatric medicine wards in Edinburgh, an Acute Care for Elders unit at Stanford, and a delirium team working on medical wards in Frankfurt. It has not been tested elsewhere.</p><p>You are free to adapt it for your setting. If you change the prompts, say what you changed and call your version “adapted from ACE-T”.</p>` },
    ],
  },
  {
    id: 'evidence', name: 'Evidence',
    items: [
      { id: 'evidence-summary', q: 'What is the evidence for ACE-T?',
        a: `<p>The evidence comes from one early developmental pilot at three hospitals.</p><ul><li>Fifty-three staff reviewed the tool. Of those who answered, 39 of 52 rated it easy or very easy to use, and 41 of 53 rated its steps clear or very clear.</li><li>A review of 60 records found delirium or suspected delirium documented more often after ACE-T was introduced: in 10 of 10 records against 1 of 10 before in Frankfurt, 10 of 10 against 0 of 10 in Edinburgh, and 9 of 10 against 3 of 10 at Stanford.</li></ul><p>The samples were small and were not chosen at random. <a href="story.html#results">Read the results and their limits</a>.</p>` },
      { id: 'outcomes', q: 'Has ACE-T been shown to improve outcomes for patients?',
        a: `<p>No. The pilot was not designed to measure clinical effectiveness, and it did not measure patient outcomes.</p><p>Completed ACE-T forms counted as documentation, so the pilot could not separate a change in care from a change in recording. It also did not measure whether actions were completed within four hours, how much staff time the form takes, or how often the form was used.</p>` },
      { id: 'validated', q: 'Is ACE-T validated?',
        a: `<p>Not yet. Content validity and usability have not been formally assessed, and the four-hour target has not been validated. The authors recommend a prospective feasibility study as the next stage.</p>` },
      { id: 'peer-review', q: 'Has the ACE-T paper been peer reviewed?',
        a: `<p>The development and pilot paper is available as a <a href="${SITE.preprint}" rel="noopener">preprint on medRxiv</a>. A preprint has not yet been peer reviewed. A link to the published paper will be added when it is available.</p>` },
      { id: 'developers', q: 'Who developed ACE-T?',
        a: `<p>The idea came from two Edinburgh clinicians: Alasdair MacLullich, a geriatrician at the University of Edinburgh who developed the 4AT, and Maggie Higgins, a nurse in Medicine of the Elderly at the Royal Infirmary of Edinburgh. They drafted the tool with Alexandra Cours of Stanford University School of Medicine and Johannes Trabert of AGAPLESION Markus Krankenhaus in Frankfurt.</p><p>Umar Saleem, Elizabeth Sampson and Nannette Storr-Street are also authors of ACE-T. <a href="story.html#team">The authors and their hospitals</a>.</p>` },
    ],
  },
  {
    id: 'permission', name: 'Cost and permission',
    items: [
      { id: 'free', q: 'Is ACE-T free? Do I need permission to use it?',
        a: `<p>ACE-T is free. No permission, payment or registration is needed. Version 1.0 is licensed under CC BY 4.0. <a href="about.html#licence">Licence and how to credit ACE-T</a>.</p>` },
      { id: 'adapt', q: 'Can I change the wording or translate ACE-T?',
        a: `<p>Yes. You may copy, adapt and translate ACE-T, with credit to the source. If you change the prompts, say so on your version, describe the changes and call it “adapted from ACE-T”. The pilot evidence applies to the form as published here.</p><p>If you translate ACE-T, please <a href="downloads.html#translations">tell us</a> so that we can list the translation.</p>` },
      { id: 'cite', q: 'How do I cite ACE-T?',
        a: `<p>Cite the development and pilot paper: Cours A, Trabert J, Higgins M, Saleem U, Sampson E, Storr-Street N, MacLullich A. Development and pilot evaluation of ACE-T, a nurse-focused delirium initial-response tool, across three health systems. medRxiv 2026.11.08.26367532 (preprint). doi: 10.64898/2026.11.08.26367532.</p><p><a href="about.html#source">Source, citation and publication status</a>.</p>` },
    ],
  },
  {
    id: 'starting', name: 'Getting started',
    items: [
      { id: 'start', q: 'How do we start using ACE-T on our ward?',
        a: `<ol><li><a href="downloads.html">Download the bedside form</a>. Print it, or edit the Word version to match your local wording.</li><li><a href="walkthrough.html">Watch the narrated walkthrough</a> with your team. It takes under five minutes.</li><li>Check the wording with your local delirium lead or practice educator.</li><li>Agree where the form is kept and where its findings are recorded, so that nothing is charted twice.</li><li><a href="downloads.html#tell-us">Tell us you are using it</a>. This is optional and takes about a minute.</li></ol><p>The three pilot hospitals each introduced ACE-T through their existing clinical teams. There was no shared training package.</p>` },
      { id: 'training', q: 'Is there training material?',
        a: `<p>Yes. The <a href="walkthrough.html">narrated walkthrough</a> explains every prompt in 4 minutes 41 seconds, with captions and a transcript. The narration, transcript and captions can be <a href="downloads.html">downloaded</a> for teaching sessions, and there is a one-page poster.</p><p>The <a href="first-four-hours.html">case example</a> follows one nurse and one patient through the first four hours.</p>` },
      { id: 'families', q: 'Where can patients and families get information about delirium?',
        a: `<p><a href="https://deliriumsupport.com/downloads/" rel="noopener">Delirium Support</a> has free printable leaflets for patients and families, including “What is delirium?”.</p>` },
    ],
  },
];

const plain = html => html.replace(/<li>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,:;?])/g, '$1').trim();

export default {
  key: 'faq', path: 'faq.html', title: "ACE-T questions and answers: delirium nursing tool FAQ",
  description: "Plain answers about ACE-T: what it is, what to do after a positive 4AT, why four hours, the evidence, permission to use it and how to start on a ward.",
  modified: '2026-12-05',
  head: () => `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${SITE.base}/faq.html#faq`, inLanguage: 'en-GB',
    mainEntity: GROUPS.flatMap(g => g.items).map(it => ({ '@type': 'Question', name: it.q, url: `${SITE.base}/faq.html#${it.id}`, acceptedAnswer: { '@type': 'Answer', text: plain(it.a) } })),
  }).replace(/</g, '\\u003c')}</script>`,
  body: () => `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Questions and answers</p>
    <h1>Questions about ACE-T</h1>
    <p class="lede">Plain answers for nurses, delirium leads and anyone deciding whether to use ACE-T. Each answer follows the ACE-T paper.</p>
    <ul class="toc" aria-label="On this page">
      ${GROUPS.map(g => `<li><a href="#${g.id}">${g.name}</a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="wrap">
    ${GROUPS.map(g => `
    <section class="faq-group" id="${g.id}" aria-labelledby="${g.id}-h">
      <h2 id="${g.id}-h">${g.name}</h2>
      ${g.items.map(it => `<article class="faq-item" id="${it.id}"><h3>${it.q}</h3>${it.a}</article>`).join('\n      ')}
    </section>`).join('')}

    <div class="band mt-3">
      <div>
        <h2>Ask a question that is missing here</h2>
        <p>Write to us. We will answer, and add the question to this page if others are likely to ask it.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-secondary" href="mailto:${SITE.contact}?subject=Question%20about%20ACE-T">${icon('chat')}Ask a question</a>
        <a class="btn btn-outline" href="downloads.html">${icon('download')}Download ACE-T</a>
      </div>
    </div>
  </div>
</section>
`,
};
