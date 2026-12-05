import { SITE } from '../layout.mjs';

export default {
  key: 'about', path: 'about.html', title: "About ACE-T: developers, clinical sources and contact",
  description: "Meet the ACE-T developers and website maintainer. Read the licence, clinical sources, evidence status, correction process and privacy information.",
  modified: '2026-12-05',
  body: () => `
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">About</p>
    <h1>About ACE-T and this website</h1>
    <p class="lede">An educational website for nurses and other healthcare staff about ACE-T, a tool for the first hours after a positive delirium screen.</p>
  </div>
</section>

<section class="section-tight" style="padding-top:0">
  <div class="wrap grid-2" style="align-items:start">
    <div class="card" id="ownership">
      <h2 style="font-size:1.5rem">Who maintains this site</h2>
      <p>This site is maintained by <a href="https://www.alasdairmaclullich.com/">Professor Alasdair MacLullich</a>, Professor of Geriatric Medicine at the University of Edinburgh and a geriatrician at the Royal Infirmary of Edinburgh. He is one of the developers of ACE-T and the 4AT.</p>
      <p>His <a href="https://edwebprofiles.ed.ac.uk/profile/alasdair-maclullich">University of Edinburgh profile</a> describes his clinical and academic work. His <a href="https://www.research.ed.ac.uk/en/persons/alasdair-maclullich/">research profile</a> lists his publications.</p>
      <p>ACE-T was developed by a team of nurses and doctors in Edinburgh, Frankfurt and Stanford. <a href="story.html#team">See the authors and affiliations</a>.</p>
    </div>
    <div class="card" id="contact">
      <h2 style="font-size:1.5rem">Contact</h2>
      <p>Professor Alasdair MacLullich<br>Professor of Geriatric Medicine, University of Edinburgh</p>
      <p>Email: <a href="mailto:${SITE.contact}">${SITE.contact}</a></p>
      <p>Post:<br>${SITE.address.join('<br>')}</p>
      <p>The same details are on his <a href="${SITE.profile}" rel="noopener">University of Edinburgh profile</a>.</p>
      <p>Please write if your team is using or adapting ACE-T, if you have comments on the tool, or if you find a problem on this site. <a href="downloads.html#tell-us">Tell us you are using ACE-T</a>.</p>
      <p class="mb-0">Please do not send identifiable patient information by email.</p>
    </div>
    <div class="card" id="evidence">
      <h2 style="font-size:1.5rem">Evidence and intended use</h2>
      <p>ACE-T is intended for nurses and other healthcare staff caring for someone with suspected delirium after detection. Use it with clinical assessment, local policy and the wider team.</p>
      <p>The evidence described on this site comes from a development study and a pilot at three hospitals. The pilot measured staff views and documentation. <a href="story.html#results">Read the results</a>.</p>
      <h3 id="limits" style="font-size:1.1rem">Limits of the evidence</h3>
      <ul class="not-list">
        <li>The pilot was not designed to measure clinical effectiveness. It did not measure patient outcomes, safety, staff workload or unintended effects.</li>
        <li>Completed ACE-T forms counted as documentation, so changes in care and changes in recording are mixed together.</li>
        <li>It did not test whether actions were completed within four hours. The four-hour target has not been validated.</li>
        <li>The samples were small and not random, and the mix of wards changed between the two periods in Edinburgh and Stanford.</li>
        <li>Reviewers knew which period each record came from, and agreement between reviewers was not tested.</li>
        <li>Staff rated the tool before it was used with patients. Content validity and usability have not been formally assessed.</li>
        <li>ACE-T has not been tested outside the three pilot settings, and electronic versions have not been formally tested.</li>
        <li>Patients and family carers were not involved in the first stage of development.</li>
      </ul>
      <p class="mt-1 mb-0">The authors recommend a prospective feasibility study as the next stage. The development and pilot paper is available as a <a href="https://www.medrxiv.org/content/10.64898/2026.11.08.26367532v1" rel="noopener">preprint on medRxiv</a>. A preprint has not yet been peer reviewed. A link to the published paper will be added when it is available.</p>
    </div>
    <div class="card" id="licence">
      <h2 style="font-size:1.5rem">Licence and permission to use</h2>
      <p><strong>ACE-T is free to use.</strong> No permission, payment or registration is needed.</p>
      <p>You may copy, share, adapt and translate ACE-T under the <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener">Creative Commons Attribution 4.0 International licence (CC BY 4.0)</a>. This includes building it into electronic health records, and commercial use.</p>
      <p>Credit the source as:</p>
      <div class="cite">ACE-T version 1.0, November 2026. © 2026 Cours A, Trabert J, Higgins M, Saleem U, Sampson E, Storr-Street N, MacLullich A. theace-t.com. Licensed under CC BY 4.0.</div>
      <p class="mt-1">If you change the prompts, say so on your version, describe the changes and call it “adapted from ACE-T”. The pilot evidence applies to the form as published here.</p>
      <p class="mb-0">The Quick Distress Assessment Tool on the form comes from McCartney et al., Age and Ageing 2025. Credit that paper when you use the score.</p>
    </div>
    <div class="card" id="source">
      <h2 style="font-size:1.5rem">Source and citation</h2>
      <p>The ACE-T content on this site is taken from the development and pilot paper, which is the source for the tool prompts and pilot results:</p>
      <div class="cite">Cours A, Trabert J, Higgins M, Saleem U, Sampson E, Storr-Street N, MacLullich A. Development and pilot evaluation of ACE-T, a nurse-focused delirium initial-response tool, across three health systems. medRxiv 2026.11.08.26367532 (preprint). doi: 10.64898/2026.11.08.26367532. <a href="https://www.medrxiv.org/content/10.64898/2026.11.08.26367532v1" rel="noopener">Read the preprint on medRxiv</a>.</div>
      <p><a href="downloads.html#download-release">Download release and website citation</a>. If you adapt a form locally, retain the ACE-T attribution and identify your local changes and date. <a href="#licence">Licence and permission to use</a>.</p>
      <p class="mt-1">The bedside prompts follow Table 1 of the paper, with the 4AT named as the screening tool. The “Why” notes on the tool page are teaching notes written for this site and checked against NICE guideline CG103. A link to the published paper will be added when it is available.</p>
    </div>
    <div class="card">
      <h2 style="font-size:1.5rem">Related resources</h2>
      <p>Resources maintained by Alasdair include the 4AT, Delirium Academy and Delirium Support. The national guidelines provide further clinical guidance:</p>
      <ul class="tick-list" style="--d-tint: var(--brand-tint)">
        <li><a href="https://www.the4at.com/" rel="noopener">The 4AT</a>: the assessment tool, user guide and training material</li>
        <li><a href="https://www.nice.org.uk/guidance/cg103" rel="noopener">NICE guideline CG103</a>: delirium prevention, diagnosis and management in hospital and long-term care</li>
        <li><a href="https://www.sign.ac.uk/our-guidelines/risk-reduction-and-management-of-delirium/" rel="noopener">SIGN 157</a>: risk reduction and management of delirium</li>
        <li><a href="https://deliriumacademy.com/" rel="noopener">Delirium Academy</a>: delirium education for healthcare staff</li>
        <li><a href="https://deliriumsupport.com/" rel="noopener">Delirium Support</a>: information for patients, families and carers</li>
      </ul>
    </div>
    <div class="card">
      <h2 style="font-size:1.5rem">Editorial approach and corrections</h2>
      <p>The bedside prompts, teaching notes and pilot findings have different sources. The prompts follow the manuscript; the added teaching notes use the clinical guidance linked above. Website edits preserve the wording and scoring of clinical instruments.</p>
      <p>The site’s content record documents a manuscript check on 23 September 2026. The language and source links were updated on 28 September 2026. Page descriptions, practical use information, the evidence summary and download citation details were updated on 2 October 2026. Contact details were added, and the web address printed on the downloads was changed to theace-t.com, on 8 November 2026. On 14 November 2026 the citation was changed to the medRxiv preprint, the bedside prompts were compared with Table 1 of the preprint, and links to family leaflets and to the TIME bundle were added. The form was labelled version 1.0 and the CC BY 4.0 licence statement was added. On 5 December 2026 the privacy information was expanded, analytics cookies were limited to 90 days, the keyboard focus indicator was made easier to see, and the phone layout was changed so that the download buttons come before the pictures. A page of questions and answers and a case example of the first four hours were added, and the limits of the evidence were brought together on this page.</p>
      <p>Source checks and website edits are recorded separately from clinical review. The website update date does not establish a new clinical review or a new instrument version. The form published here is ACE-T version 1.0 (November 2026). Corrections to prompts, scoring or pilot figures are checked against the source manuscript; changes to teaching guidance are checked against the linked clinical guidelines. A published paper will replace the submitted manuscript as the primary evidence source when available.</p>
      <p>The site is maintained by Professor Alasdair MacLullich, University of Edinburgh. To report a content or accessibility problem, email <a href="mailto:${SITE.contact}">${SITE.contact}</a>.</p>
      <p class="mb-0">Please do not send identifiable patient information by email.</p>
    </div>
    <div class="card" id="accessibility">
      <h2 style="font-size:1.5rem">Accessibility</h2>
      <p class="mb-0">The site uses readable text sizes, keyboard-accessible controls, layouts that adapt to phones, a text alternative for every chart, and captions and a transcript for the walkthrough. Animations are reduced if your device asks for reduced motion.</p>
    </div>
    <div class="card" id="privacy" style="grid-column:1 / -1">
      <h2 style="font-size:1.5rem">Privacy</h2>
      <div class="privacy-cols">
      <p>This is a static website with no forms, accounts or patient data entry. Limited Google Analytics is on unless you turn it off.</p>
      <h3 style="font-size:1.1rem">Who is responsible</h3>
      <p>Professor Alasdair MacLullich maintains this website and is responsible for its limited use of Google Analytics. For questions about this notice, email <a href="mailto:${SITE.contact}">${SITE.contact}</a>.</p>
      <h3 style="font-size:1.1rem">Cookies and analytics</h3>
      <p>Limited Google Analytics (measurement ID G-Z1V76FJWPK) loads when a page opens unless you have turned it off. It is used only to produce statistical information about how the website is used and to improve it. It records page views, including the page address and title, and interactions such as clicks on download links. Google also receives the referring website, approximate location, and browser and device type. Page addresses are sent without query strings, except campaign tags beginning “utm_”, which show which link or post a visit came from. Granular location and device collection, Google Signals, advertising and profiling are disabled.</p>
      <p>A notice on your first visit lets you keep analytics on or turn it off. You can use the whole website either way, and you can change your choice at any time through “Analytics preferences” in the footer.</p>
      <ul>
        <li><code>_ga</code>: a Google Analytics cookie used to distinguish visits. It lasts for no more than 90 days.</li>
        <li><code>_ga_Z1V76FJWPK</code>: a Google Analytics cookie used to maintain session information. It lasts for no more than 90 days.</li>
        <li>Your choice is kept in your browser’s local storage, with a marker recording that the 90 day cookie limit has been applied. Both stay until you clear your browser data.</li>
      </ul>
      <h3 style="font-size:1.1rem">Basis, retention and choices</h3>
      <p>For storage and access on your device, this website relies on the statistical purposes exception in the Privacy and Electronic Communications Regulations. For any related personal data processing, the lawful basis is the maintainer’s legitimate interest in understanding and improving this website. You can object free of charge at any time through “Analytics preferences” in the footer. Turning analytics off stops measurement and removes this site’s analytics cookies.</p>
      <p>Google Analytics retains event and user data for 14 months. Returning to the site does not extend this period. Google may process analytics data outside the United Kingdom and describes the safeguards it uses in <a href="https://support.google.com/analytics/answer/6004245" rel="noopener">Safeguarding your data</a> and its <a href="https://policies.google.com/privacy" rel="noopener">Privacy Policy</a>.</p>
      <h3 style="font-size:1.1rem">Your rights</h3>
      <p>You may ask about personal data connected with this website, object to its use, or ask for correction or deletion where those rights apply. Email <a href="mailto:${SITE.contact}">${SITE.contact}</a>. You can also <a href="https://ico.org.uk/make-a-complaint/" rel="noopener">raise a concern with the Information Commissioner’s Office</a>.</p>
      <h3 style="font-size:1.1rem">Hosting and other websites</h3>
      <p class="mb-0">The hosting provider, GitHub Pages, may process technical information such as IP addresses and browser details for delivery and security; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub’s privacy statement</a>. Websites linked from this site have their own privacy notices.</p>
      </div>
    </div>
  </div>
</section>
`,
};
