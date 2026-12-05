# Clinical content notes

Reviewed 23 September 2026 against the manuscript for submission (7 September 2026 version).

- The manuscript is the source of authority. The prompts follow Table 1 (revised pilot version), with the 4AT named as the default screening tool and other local tools allowed ("Document 'delirium' or '? delirium' and the 4AT (or local screening) score").
- Domain names: Acute Triggers, Patient Experience, Treatment (nursing treatment and communication). The name comes from ACute triggers, patient Experience, Treatment. The provisional version was called ACE-T-N (Supplement 1).
- Four hours: complete, start or escalate applicable actions within four hours of the positive screen. Urgent concerns need immediate action. Actions can run in parallel. Four hours is a practical target, not a safety threshold.
- Scope: ACE-T does not ask nurses to diagnose the cause or order investigations outside local policy, and does not replace multidisciplinary care.
- The "Why" lines on the tool page are teaching notes written for the website and checked against NICE CG103 (recommendations and context). They are not part of Table 1 and are not on the printed form.
- QDAT wording follows the manuscript footnote, with UK spelling; source reference McCartney et al., Age Ageing 2025;54(6):afaf166 (reference 21 in the manuscript).
- Pilot results are reported site by site, as in the manuscript, with its limitations: small non-random samples, changes in ward mix, forms counted as documentation, no test of four-hour completion, no patient outcomes. No effectiveness claims.
- Staff survey figures: 53 respondents (26 nurses, 19 physicians, 8 advanced practice providers); easy or very easy to use 39/52; clear 41/53; helpful for nursing assessment and management 37/53; helpful for improving care 37/52; section unclear 21/52.
- Narration: the existing ElevenLabs track (version B, "ACE-T at the bedside", September 2026). Its script was written from the August 2026 tool and manuscript and matches Table 1 in substance.
- No conflict of interest statements, AI disclosures or disclaimers are added to the site content.
- Delirium prevalence and outcomes on the Why page are from NICE CG103 (context section). 4AT scoring bands are from the official 4AT user guide.

## 14 November 2026

- The paper is now a medRxiv preprint (posted 9 November 2026): medRxiv 2026.11.08.26367532, https://www.medrxiv.org/content/10.64898/2026.11.08.26367532v1. Citations on the site and on the forms were changed from "Submitted for publication, 2026" to the preprint.
- The 22 prompts in `src/data/tool.mjs` were compared with Table 1 of the preprint, read from the table image on medRxiv (T1.large.jpg). The number, order and meaning of the prompts are the same (9 Acute Triggers, 6 Patient Experience, 7 Treatment). On 14 November 2026 Alasdair MacLullich decided that the form takes the Table 1 wording in three places: "other necessary communication aids", QDAT level 3 "requiring ongoing reassurance", and the QDAT instruction "Observe the patient and ask". Seven small differences from Table 1 remain, all in presentation:
  1. Table 1: "Observations (pulse, blood pressure, oxygen saturation, respiratory rate, temperature and conscious level)". Form: "Observations: pulse, blood pressure, oxygen saturation, respiratory rate, temperature, conscious level".
  2. Table 1: "(e.g., urinalysis or wound check)". Form: "(for example, urinalysis or wound check)".
  3. Table 1: "Assess pain (none / mild / moderate / severe)". Form: "Assess pain: none / mild / moderate / severe".
  4. Table 1: "(e.g., whether a single room is needed)". Form: "(for example, whether a single room is needed)". The QDAT levels also use "for example".
  5. Table 1: "the local screening score". Form: "the 4AT (or local screening) score". Deliberate.
  6. The form adds "Score: ____" after the QDAT prompt.
  7. UK spelling "Verbalises", and the domain label "Treatment · Nursing treatment and communication" where Table 1 has "Treatment (Nursing)".
  The tool page and the poster use shorter plain English versions of some prompts (the `t` values). The narrated walkthrough says "other communication aids"; the recording is not changed.
- Added: a link from the leaflet prompt to the printable family leaflets on deliriumsupport.com; a short account of how ACE-T relates to the TIME bundle (Why page), taken from the paper's Methods; an optional "Tell us you are using ACE-T" email link and a translations note (Downloads page); the authors' names on the home page; a count of form downloads in analytics (`ace_t_download` event).
- Licence and version (added after the co-authors agreed): the form is ACE-T version 1.0 (November 2026), free to use under CC BY 4.0 with no permission needed. The statement is on the About page (#licence), the Downloads page, the footer of every page, the PDF and Word forms, the poster and llms.txt. Adapted versions say what changed and are called "adapted from ACE-T". Keep the prompts unchanged until a new version number is issued.

## 5 December 2026

No clinical wording changed. The 22 prompts, the QDAT, the PDFs, the Word form and the poster are as released on 14 November 2026.

- Analytics brought into line with alasdairmaclullich.com and the4at.com: analytics cookies last 90 days and are not renewed (older cookies are removed once), and the privacy notice on the About page now names who is responsible, the cookies, the legal basis (the statistical purposes exception in PECR, and legitimate interest), the 14 month retention period and visitors' rights. In Google Analytics, user data retention is no longer renewed on each visit and granular location and device collection is off.
- The `ace_t_download` event added on 14 November was removed. Downloads are counted by Google's automatic `file_download` event, which has run since October and is the key event. It covers the PDF, Word, MP3 and text files. It does not count clicks on the poster PNG or the captions file.
- Phones: the home page text and buttons now come before the illustration, the download buttons come before the preview pictures, and the analytics notice is smaller.
- The keyboard focus ring has a dark inner ring as well as the amber one, so that it shows on light and dark surfaces.
- Downloads page: the translations note no longer asks people to write first, and the poster sizes are given separately for PDF and PNG.
- Structured data names all seven authors.
- Added `.github/workflows/check.yml`: rebuilds the site, fails if `docs/` differs from the committed copy, and runs `scripts/check.mjs`.
- Later on 5 December 2026, two pages were added. No prompt wording changed.
  - `faq.html` (`src/pages/faq.mjs`): 23 questions and answers. Each answer follows the preprint or wording already on the site. Points taken from the preprint that were not on the site before: the four-hour target was set after staff suggested different timescales (Methods, staff survey and revision); Stanford used ACE-T after a positive CAM screen and Frankfurt after a positive 4AT (Methods, pilot introduction); content validity and usability have not been formally assessed, and electronic integration is still to be tested (Discussion).
  - `first-four-hours.html` (`src/pages/case.mjs`): a case example written for the site, with one entry for each of the 22 prompts in the order of `src/data/tool.mjs`. The patient, nurse and daughter are invented. It makes no claim about patient outcomes and repeats the pilot's limits. The 4AT score of 7 is consistent with 4AT scoring (2 for the AMT4, 1 for attention, 4 for acute change).
- 5 December 2026, decided by Alasdair MacLullich: the limits of the evidence are set out in one place, the About page (`about.html#evidence`, list at `#limits`). Other pages state what the pilot measured and found, and do not repeat the limits. This replaces the earlier practice of repeating them beside each result. Still no effectiveness claims anywhere on the site. Scope statements (ACE-T does not diagnose delirium, is not a prevention programme, does not replace medical assessment) and the safety statement that four hours is not a safety threshold stay where they are. The recorded narration and its transcript are unchanged.
- 5 December 2026, wording pass: `faq.html` and `first-four-hours.html` were edited through the AI writing platform (jobs `acet-site-faq-2026-12-05` and `acet-site-case-2026-12-05`, mode `de_ai_edit`, minimum edits, genre `website_4at` as the nearest match). Ten wording changes, no change to clinical content, numbers or prompt wording.
  - FAQ: the opening line now says that answers about the tool and its evidence follow the paper (answers about training material, leaflets and starting on a ward come from this site); "ACE-T runs alongside it" became "use ACE-T alongside it" (the narration's wording); "sets out" became "lists"; "its steps" became "its instructions and steps" (the paper's wording); the three documentation results are given as before and after figures for each hospital.
  - Case example: the two "the three domains run" sentences now name the nurse as the one doing the work; "Studies have found" became "Several studies cited in the ACE-T paper found" with "clinical action" restored from the paper; the scope point in "What the example shows" states what Sam did first and what she did not do second; "at all three hospitals" became "at each of the three pilot hospitals".
  - Also changed for the same house rule ("set out"): one line on `story.html` and one in `llms.txt` now say "listed".
  - Kept on purpose because they repeat the recorded narration or wording on the Tool and Why pages: "supports a team response", "does not ask nurses to manage delirium alone", "does not instruct you to do every item", "stay with the team members whose role covers them", "It is not a prevention programme".
- 5 December 2026, asked for by Alasdair MacLullich: on `first-four-hours.html` the heading "What happens next is often not written down" became "Delirium guidelines mostly do not specify who should do what after a positive screen" (his wording). The old heading could be read as saying that nurses do not record what they do. The card under it is unchanged.
- 5 December 2026, design pass asked for by Alasdair MacLullich, to remove stock template features. Colours, typefaces, illustrations and page layout are unchanged. No wording of the tool changed.
  - Small labels above headings: 19 removed where the heading already said the same thing. Eight kept because they carry information (For nurses, A case example twice, Questions and answers on the home card, Transcript, A useful term, Optional score, and the label on the page-not-found page). They are now in ordinary sentence case, with no line in front and no wide letter spacing.
  - Text links no longer end in an arrow. They are underlined like other links. The two arrows in the "positive screen to shared plan" diagram stay, because they show order.
  - The lists of points on the home page (6) and the Why page (9) are no longer boxed cards with an icon tile each. Each point has a heading under a teal line.
  - Shadows removed from ordinary cards and from the main button. The walkthrough player and its preview keep theirs.
  - Footer column headings, download details and story chapter labels are in sentence case. Middle dots in labels were replaced with commas or removed.
  - The home page pictures no longer move. The walkthrough player keeps its animation.
