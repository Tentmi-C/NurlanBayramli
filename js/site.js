/* ==========================================================================
   Nurlan Bayramli: content and page templates.
   To publish an email address, put it between the quotes below. The contact
   buttons on the Links page, the CV and the footer appear by themselves.
   ========================================================================== */
const CONTACT_EMAIL = '';

const filename = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
const pageFile = /\.html$/.test(filename) ? filename : filename + '.html';
const img = f => 'assets/images/web/' + f;
const ext = (url, label, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const figure = (f, alt, cap, cls = '') => `<figure class="photo ${cls}"><img src="${f.includes('/') ? f : img(f)}" alt="${alt}" loading="lazy">${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;

/* --------------------------------------------------------------------------
   Projects. `dye` and `id` choose the woven motif (see weave.js).
   -------------------------------------------------------------------------- */
const LINKS = {
  regime: [['Research code', 'https://github.com/MYRADhub/regime-detection']],
  'portfolio-lab': [['Open PortfolioLab AI', 'https://portfoliolab-navy.vercel.app'], ['Watch the TV presentation', 'https://youtu.be/Vgywex-TbBs?si=k0npIQ1Tm7GsR5uB'], ['Source code', 'https://github.com/MYRADhub/portfoliolab-ai']],
  unimatch: [['Try the UniMatch demo', 'https://unimatch-mvp.onrender.com']],
  juhuri: [['Visit Juhuri AI', 'https://juhuriai.online'], ['Explore the words', 'https://juhuriai.online/#words']],
  library: [['Browse the newspaper catalogue', 'https://web2.anl.az/qazet.php']],
  aramizda: [['Open Aramızda', 'https://aramizda-ten.vercel.app/']],
  'purchase-schedules': [['ABB investor information', 'https://abb-bank.az/en/investorlarla-elaqe']],
  'early-finance': [['ABB investor information', 'https://abb-bank.az/en/investorlarla-elaqe']],
  'history-club': [['Landau School', 'https://landauschool.com/en']]
};

const PROJECTS = [
  { id: 'regime', dye: 'indigo', url: 'regime.html', group: 'Research', name: 'Does Look-Ahead Bias Fake Good Risk Forecasts?', short: 'Look-ahead bias',
    line: 'How much better a risk model looks when it can secretly see the future.', role: 'Independent researcher and co-author', stage: 'Manuscript submitted for review',
    part: 'I contributed to the data analysis and to writing the manuscript.', withWho: 'Rauf Novruzlu, Aydan Nuriyeva, Narmin Alizada and Murad Ismayilov', made: 'Paper, open code and 25 automated tests' },
  { id: 'portfolio-lab', dye: 'madder', url: 'portfolio-lab.html', group: 'Research', name: 'PortfolioLab AI', short: 'PortfolioLab AI',
    line: 'A research tool that finds the risks stocks share beneath their sector labels.', role: 'Co-creator', stage: 'Working tool, validation continuing',
    part: 'I collected financial data, checked whether the method gave usable results, and proposed a change to it that the team adopted.', withWho: 'The PortfolioLab team', made: 'Web tool covering 503 companies, open code, a TV presentation' },
  { id: 'harvest', dye: 'teal', url: 'harvest.html', group: 'Tools people can use', name: 'From Harvest to Profit', short: 'From Harvest to Profit',
    line: 'Helps farming families compare buyers by the money they will really receive.', role: 'Farmer engagement and market research lead', stage: 'Completed, first place at Qusar 2026',
    part: 'I coordinated outreach, collected dated buyer quotes, and built the tool that compares buyers by net proceeds.', withWho: 'Farid Azizov, who built and tested the ledger, calculator and cash-flow template', made: 'Azerbaijani-language toolkit, workshops, 3 to 5 case studies', dates: 'September 2025 to August 2026' },
  { id: 'tie-myself', dye: 'walnut', url: 'tie-myself.html', group: 'Tools people can use', name: 'I Tie Myself', short: 'I Tie Myself',
    line: 'A silk kəlağayı that women can fasten on their own during cancer treatment.', role: 'Outreach and collaboration', stage: 'Prototype, preparing user tests',
    part: 'I connected the team with artisans, specialists and institutions, and brought their feedback into the design.', withWho: 'A student team, artisans and health specialists', made: 'Fastening concept and physical prototype' },
  { id: 'unimatch', dye: 'weld', url: 'unimatch.html', group: 'Tools people can use', name: 'UniMatch', short: 'UniMatch',
    line: 'Organizes university applications so that people can judge them more consistently.', role: 'Founder and project lead', stage: 'Used in 2026 admissions at two universities, still in development',
    part: 'I started the project, led product design, coordinated the team and worked on the evaluation workflow.', withWho: 'A student team, with testing by university admissions staff', made: 'AI-assisted review demo for essays, grades and activities' },
  { id: 'library', dye: 'sky', group: 'Culture and language', name: 'National Library newspaper archive', short: 'Newspaper archive',
    line: '500 Azerbaijani newspaper issues from the early 1990s, digitized page by page.', role: 'Digitization, with Hasan Ismayilov', stage: '500 issues digitized',
    part: 'I digitized issues, journals and brochures, keeping every page whole.', withWho: 'Hasan Ismayilov', made: '500 newspaper issues, with selected journals and brochures',
    story: 'With Hasan Ismayilov, I digitized 500 Azerbaijani newspaper issues from the early 1990s, along with journals and brochures. We kept each page intact, so readers can see what appeared beside a headline on the day it ran. The first phase is complete and open to readers through the Library’s online archive, and we are working with the Library to choose the next collections.' },
  { id: 'mathroutes', dye: 'indigo', group: 'Teaching and leadership', name: 'MathRoutes', short: 'MathRoutes',
    line: 'Free, movement-based maths for children aged five to nine with ADHD.', role: 'Founder', stage: '20 teen mentors trained',
    part: 'I founded the program, trained 20 teen mentors to run the activities, and presented it on Mədəniyyət TV.', withWho: 'Ilyas Taghiyev and 20 teen mentors', made: 'Activity sessions, worksheets, mentor training',
    story: 'I founded a free mathematics program for children aged five to nine with ADHD. Children arrange colored shapes, invent rules, and challenge each other to predict the next piece. I trained 20 teen mentors to run the activities and presented the program on Mədəniyyət TV.' },
  { id: 'juhuri', dye: 'madder', group: 'Culture and language', name: 'Juhuri AI', short: 'Juhuri AI',
    line: 'An online home for Juhuri, the language of the Mountain Jews.', role: 'Website and language collection', stage: 'Live website',
    part: 'I helped build the website and gather material for the language collection.', withWho: 'The Juhuri AI student team', made: 'Website and word collection',
    story: 'Juhuri is the language of the Mountain Jews. I helped build a website for it and gather information for the collection, which shows the language in its Latin, Cyrillic and Hebrew forms.' },
  { id: 'aramizda', dye: 'teal', group: 'Tools people can use', name: 'Aramızda', short: 'Aramızda',
    line: 'A relationship-support platform shaped by years of volunteering at a shelter.', role: 'Co-founder and developer', stage: 'Live, supported by the Youth Foundation',
    part: 'I shaped the idea, developed the platform with Jamal, and presented it to the State Committee.', withWho: 'Jamal Naghizade', made: 'Working website',
    story: 'Aramızda means “between us”. Jamal and I built a platform that helps people talk through conflict in their relationships. The questions behind it come from my years of volunteering at a shelter. We presented it to Azerbaijan’s State Committee for Family, Women and Children Affairs, and the project won Youth Foundation support.' },
  { id: 'rehabilitation', dye: 'walnut', group: 'Research', name: 'Measuring rehabilitation outcomes', short: 'Rehabilitation outcomes',
    line: 'Which numbers show that a rehabilitation program changed someone’s life?', role: 'Policy analysis', stage: '2024 to 2025',
    part: 'I compared five years of data from six European countries and proposed three new measures.', withWho: 'An EU-supported rehabilitation reform project', made: 'A framework that grew from 10 to 13 criteria',
    story: 'I compared five years of data across six European countries for an EU-supported rehabilitation reform project. I proposed tracking sustained employment, household income and reliance on social assistance. Those measures expanded the framework from ten criteria to thirteen.' },
  { id: 'purchase-schedules', dye: 'indigo', group: 'Tools people can use', name: 'FeeLens', short: 'FeeLens',
    line: 'Shows beginners what fees and timing do to a small investment.', role: 'Creator and teacher', stage: 'Taught to 350 beginners',
    part: 'I built the simulator, redesigned it when my first idea turned out wrong, and taught 350 beginners with it.', made: 'Bilingual investment simulator and lessons',
    story: 'I built a bilingual investment simulator from ABB brokerage fees and historical prices. I expected that batching purchases would improve returns. It did not do so consistently, so I redesigned the tool to show fees against market-entry timing. I then taught 350 beginners, and correct answers to unfamiliar investment scenarios rose from 84 to 266.' },
  { id: 'twelfth-player', dye: 'madder', group: 'Research', name: 'The Twelfth Player', short: 'The Twelfth Player',
    line: 'Does the crowd change what a referee sees?', role: 'Co-founder and research lead', stage: 'Experiment in design',
    part: 'I lead the experimental design, the football scenarios and the statistical method.', withWho: 'Ilyas, technical lead, and Leyli, sports research lead', made: 'Study design and planned online experiment',
    story: 'I started a three-person research project on bias in refereeing. We are designing controlled football scenarios to measure how crowd pressure, team loyalty and match context affect a referee’s decision. It brings together sports psychology, behavioral economics and statistics.' },
  { id: 'sat', dye: 'weld', group: 'Teaching and leadership', name: 'Teaching SAT grammar', short: 'SAT grammar',
    line: 'Sentence boundaries, broken into decisions students can practice.', role: 'Peer teacher', stage: 'School workshop',
    part: 'I wrote the presentation and practice questions, and taught the session.', made: 'Presentation and practice set',
    story: 'I created a school workshop on SAT grammar and punctuation. It breaks sentence-boundary questions into small decisions that students can practice for themselves. The presentation reached approximately 700 students.' },
  { id: 'history-club', dye: 'indigo', group: 'Teaching and leadership', name: 'Landau School History Club', short: 'History Club',
    line: 'Weekly seminars where students argue historical decisions from the inside.', role: 'Founder and leader', stage: 'Weekly, Grades 10 and 11',
    part: 'I founded the club, plan the weekly seminars, choose readings, and rotate who researches and moderates.', withWho: 'Around 20 students at Landau School', made: 'Seminars, debates, presentations and quizzes',
    story: 'I founded a club where students can work through historical choices together. Members take turns researching, debating and moderating, so nobody only listens.' },
  { id: 'spark', dye: 'teal', group: 'Teaching and leadership', name: 'Spark', short: 'Spark',
    line: 'Taking over a startup team less than two weeks before the deadline.', role: 'Stepped in as team lead', stage: 'Competition entry, team of four',
    part: 'I took over coordination and assigned the prototype, research and pitch work.', withWho: 'A team of four, SABAH startup competition', made: 'An AI education proposal',
    story: 'Our four-person team was preparing an AI education proposal for the SABAH startup competition when the original lead stepped away, less than two weeks before the deadline. I took over coordination, divided the remaining work, and we finished the proposal.' },
  { id: 'early-finance', dye: 'sky', group: 'Research', name: 'Studying a public offering', short: 'Public offering',
    line: 'The grade nine question that started my interest in markets.', role: 'Independent study', stage: 'Grade 9',
    part: 'I read the offering documents and learned how dividends work.', made: 'My first market research',
    story: 'In grade nine I studied an ABB public share offering and how dividends work. It was the first time I connected a financial disclosure with a real decision someone had to make.' },
  { id: 'maaseh', dye: 'sky', group: 'Concepts', name: 'MA’ASEH', short: 'MA’ASEH',
    line: 'An illustrated magazine about ethical choices.', role: 'My concept', stage: 'Concept', concept: true,
    part: 'I proposed the magazine and the theme of its first issue.', made: 'Magazine concept',
    story: 'An illustrated magazine concept that explores ethical choices through stories inspired by Jewish tradition. The first issue, “The Price of Silence”, would ask when staying silent becomes a decision.' },
  { id: 'regional-archive', dye: 'walnut', group: 'Concepts', name: 'Digital Heritage Archive', short: 'Heritage Archive',
    line: 'Making books and records from Azerbaijan’s regions easier to find.', role: 'My concept', stage: 'Concept', concept: true,
    part: 'I proposed the idea and am working out how it could be organized.', made: 'Proposal',
    story: 'A proposal for making historical books and regional materials from Azerbaijan easier to discover. It is separate from the National Library newspaper archive, which I have already worked on.' },
  { id: 'historical-fitness', dye: 'weld', group: 'Concepts', name: 'Historical Fitness Experience', short: 'Historical Fitness',
    line: 'Exercise milestones that move you along a historical map.', role: 'My concept', stage: 'Concept', concept: true,
    part: 'I proposed the idea.', made: 'Concept',
    story: 'A concept that links exercise with a historical map. Each milestone would move you along a real campaign route and open the next place and its story.' }
];
PROJECTS.forEach(p => { p.url = p.url || 'projects.html?project=' + p.id; });
const byId = id => PROJECTS.find(p => p.id === id);

/* Panels and questions used on the smaller project pages */
const PANELS = {
  library: [['Issue', '500 newspaper issues', 'Early-1990s issues, digitized alongside journals and brochures.'], ['Page', 'The original spread', 'Headlines, advertisements and everyday notices can be read together.']],
  mathroutes: [['Pattern', '●　▲　●　▲', 'Decide what comes next before opening the other rule.'], ['Another rule', '●　▲　●　▲　■', 'A child might repeat a block of four and then add a square. Ask them to explain their rule.']],
  juhuri: [['Latin', 'Cuhuri', 'One of the three written forms shown on Juhuri AI.'], ['Cyrillic', 'Жугьури', 'The same language name written in Cyrillic.'], ['Hebrew', 'ז׳אוּהאוּראִ', 'The Hebrew-script form shown on the website.']],
  rehabilitation: [['Before', '10 criteria', 'The original framework offered a starting point for comparing outcomes.'], ['After', '13 criteria', 'I proposed adding employment retention, household income and reliance on social assistance.']],
  sat: [['Sentence', 'The meeting ended ___ everyone stayed.', 'Try filling the gap with punctuation.'], ['One solution', 'The meeting ended. Everyone stayed.', 'Both clauses can stand alone, so a period and a capital letter make the boundary clear.']],
  maaseh: [['First panel', 'A witness sees something.', 'The proposed opening issue asks how responsibility begins.'], ['Next panel', 'A witness stays silent.', 'What detail in the next frame would reveal the reason?']],
  'purchase-schedules': [['Buy regularly', 'More purchase dates', 'Frequent small purchases spread the dates at which you enter the market.'], ['Batch purchases', 'Fewer fees', 'Combining purchases can reduce fees, but it changes the entry price.']],
  'historical-fitness': [['Move', 'Walk a segment', 'In the concept, a movement milestone advances you along a route.'], ['Explore', 'Open a checkpoint', 'A checkpoint would reveal the place and why it mattered.']],
  'early-finance': [['Ownership', 'One share', 'Buying a share means owning a small part of a company.'], ['Distribution', 'Dividend', 'A payout and a change in market price are separate parts of a shareholder’s experience.']],
  'twelfth-player': [['Question', 'Is refereeing biased?', 'The study examines bias in refereeing decisions.'], ['Method', 'Controlled scenarios', 'Football situations are built so that only one factor changes at a time.']],
  'history-club': [['Military delegation', 'Build an army', 'How would the new republic defend its independence?'], ['Diplomatic delegation', 'Seek recognition', 'Who would supply an army if neighboring governments refused to recognize the state?']]
};
const QUESTIONS = {
  library: ['Why preserve an entire page?', 'An advertisement beside political news shows what daily life shared a page with. A transcript easily loses that.'],
  mathroutes: ['● ▲ ● ▲ What comes next?', 'A circle follows if the rule is to repeat the pair. Can you invent a different rule that fits the first four shapes?'],
  aramizda: ['What shaped the idea?', 'My years volunteering at a shelter shaped the questions Jamal and I brought to the platform.'],
  rehabilitation: ['Why measure whether people keep a job?', 'A job placement captures one moment. Retention shows whether the person is still working afterwards.'],
  sat: ['Could a period fit here? “The meeting ended __ everyone stayed to talk.”', 'Yes. Both sides can stand as complete sentences. Capitalize “Everyone” after the period.'],
  maaseh: ['When does silence become a decision?', 'Imagine two witnesses. One fears speaking up. The other expects someone else to act. How would you draw the difference?'],
  'purchase-schedules': ['Why can batching change the outcome?', 'Fewer purchases can reduce fees, but waiting changes the dates and prices at which you buy. Moving the start date can reverse which schedule comes out ahead.'],
  'regional-archive': ['How might a reader find a publication?', 'One path begins with a region, then narrows by publication and year.'],
  'early-finance': ['How does a dividend differ from a change in price?', 'A dividend distributes earnings to shareholders. The market value of the shares can rise or fall separately.'],
  'twelfth-player': ['Can the same foul look different to a referee?', 'That is the question the study is built around. The scenarios change one factor at a time, so crowd pressure, loyalty and match context can be measured separately.'],
  'history-club': ['In 1918, should the new republic have put an army or recognition first?', 'One delegation asked who would supply an unrecognized state. The other asked what recognition could protect without an army. Each had to answer the other’s strongest objection.']
};
// illustrations, for the projects that have no photo yet
const COVERS = {
  aramizda: ['covers/aramizda.webp', 'Illustration of two overlapping speech bubbles'], rehabilitation: ['covers/rehabilitation.webp', 'Illustration of a woman climbing steps to an open door'],
  'purchase-schedules': ['covers/purchase-schedules.webp', 'Illustration of a calendar and growing stacks of coins'], spark: ['covers/spark.webp', 'Illustration of four hands around a light bulb'],
  'regional-archive': ['covers/regional-archive.webp', 'Illustration of a card catalogue and a map'], 'historical-fitness': ['covers/historical-fitness.webp', 'Illustration of a marked route across hills'],
  'early-finance': ['covers/early-finance.webp', 'Illustration of a share certificate and coins'], maaseh: ['covers/maaseh.webp', 'Illustration of an open illuminated book under a lamp'],
  'twelfth-player': ['twelfth-player-cover.svg', 'A football pitch seen from above, ringed by a crowd']
};

/* Real photos, first one first. It opens the project's page, stands in the project lists and
   goes with answers in the question box. The rest follow lower on the page.
   To add one: put the file in assets/images/web/, then [file, description, caption, focus]. */
const PHOTOS = {
  regime: [['economics-olympiad.jpg', 'Nurlan holding a certificate between two CESD representatives', 'Nurlan, co-author of the study, at the 2025 CESD Economics Competition', '50% 32%']],
  harvest: [['conference.jpg', 'Nurlan standing in front of a conference banner', 'Nurlan, who led farmer outreach. The photo is from a regional conference.', '60% 58%']],
  'portfolio-lab': [['portfoliolab-tv-presentation.jpg', 'Nurlan presenting on a television set', 'Presenting PortfolioLab AI on Mədəniyyət TV', '35% 30%'], ['portfoliolab-tv-wide.jpg', 'Nurlan presenting to three panelists in a television studio', 'In the Mədəniyyət TV studio', '4% 50%']],
  'tie-myself': [['tie-myself-team-new.jpg', 'The team presenting the project beside a projected slide', 'Presenting the project', '60% 60%'], ['kelaghayi.jpg', 'Three team members in front of an Azerbaijani carpet', 'With teammates, in front of an Azerbaijani carpet']],
  unimatch: [['unimatch-showcase.jpg', 'Nurlan beside the UniMatch banner', 'At the UniMatch stand', '50% 22%'], ['unimatch-market-sizing.jpg', 'Nurlan presenting a market-sizing slide', 'Presenting the market-sizing slide']],
  library: [['national-library-visit.jpg', 'Two students and a library representative holding books about the Azerbaijan National Library', 'At the Azerbaijan National Library, with copies of the library’s book', '50% 62%'], ['national-library-office.jpg', 'Two students standing with a library representative in an office', 'At the National Library']],
  juhuri: [['juhuri-2.jpg', 'Five students in front of an event banner', 'From the Juhuri AI project', '50% 50%'], ['juhuri-1.jpg', 'Nurlan standing in front of an event banner', 'Nurlan, from the same day']],
  sat: [['sat-teaching-2.jpg', 'Students in a school hall raising their hands while two presenters stand at the front', 'From the SAT grammar project', '60% 50%'], ['sat-teaching-1.jpg', 'Two students talking beside a row of yellow chairs', 'From the SAT grammar project']],
  mathroutes: [['assets/images/covers/session-3.webp', 'Two mentors looking over a worksheet at a table', 'Looking closely at the shapes on a worksheet', '60% 25%']],
  'history-club': [['history-of.jpg', 'A student at a whiteboard headed “History of”, with others around a laptop', 'Working through a problem together', '62% 40%'], ['history-club.jpg', 'Students leaning over a table during a group activity', 'A History Club activity']]
};
const photoUrl = p => p[0].includes('/') ? p[0] : img(p[0]);
const shot = (id, i = 0) => { const p = PHOTOS[id][i]; return figure(p[0], p[1], p[2]); };
// the project's photo with its motif sewn on the corner, or the motif alone when there is no photo
const thumb = p => PHOTOS[p.id] ? `<span class="thumb"><img src="${photoUrl(PHOTOS[p.id][0])}" alt="" loading="lazy" style="object-position:${PHOTOS[p.id][0][3]}">${Weave.svg(p.id, p.dye)}</span>` : Weave.svg(p.id, p.dye);

/* --------------------------------------------------------------------------
   Supporting documents, in assets/documents/. `js/viewer.js` opens them on the page.
   [file, what it is, who wrote it, date, what it says]
   -------------------------------------------------------------------------- */
const DOCS = {
  regime: ['regime-detection-var-paper.pdf', 'Does Look-Ahead Bias Fake Good Risk Forecasts? Measuring the Hindsight Premium in Regime-Switching Value-at-Risk', 'Rauf Novruzlu, Aydan Nuriyeva, Narmin Alizada, Nurlan Bayramli and Murad Ismayilov', '13 pages', 'The full paper, with its authors in the order it lists them. We did the research independently. Murad Ismayilov is listed at Stanford University, which describes student status and not sponsorship by the university.'],
  abb: ['abb-internship-letter.pdf', 'Internship confirmation and recommendation letter', 'ABB Airport Branch', '5 November 2026'],
  aztech: ['aztech-internship-certificate.pdf', 'Internship certificate', 'Aztech', '12 November 2026'],
  bse: ['baku-stock-exchange-internship-letter.pdf', 'Internship confirmation and recommendation letter', 'Baku Stock Exchange', '7 October 2026'],
  mcdonalds: ['mcdonalds-internship-letter.pdf', 'Internship confirmation and recommendation letter', 'McDonald’s Azerbaijan', '13 November 2026'],
  eyba: ['eyba-conference-letter.pdf', 'Recommendation letter for the youth speakers', 'Bar Association of Azerbaijan', '15 October 2026'],
  judo: ['judo-world-championships-letter.pdf', 'Volunteer confirmation and recommendation letter', 'Azerbaijan Judo Federation', '13 November 2026'],
  regatta: ['president-cup-regatta-letter.pdf', 'Volunteer confirmation letter', 'Azerbaijan Water Sports Federation', '11 November 2026'],
  aztuAward: ['aztu-letter-of-award.jpeg', 'Letter of Award', 'Azerbaijan Technical University', '28 December 2026'],
  aztuCertificate: ['aztu-certificate-of-appreciation.jpeg', 'Certificate of Appreciation', 'Azerbaijan Technical University', '28 December 2026'],
  cesd: ['cesd-economics-competition-certificate.jpg', 'Certificate of Appreciation', 'Center for Economic and Social Development', '30 June 2025'],
  harvest: ['harvest-letter-of-appraisal.pdf', 'Letter of appraisal', 'Agrarian Innovation Center', '8 October 2026', 'Describes what Farid Azizov and I each did between September 2025 and August 2026, and records our joint first place at Qusar with an AZN 5,000 prize each.'],
  tie: ['i-tie-myself-support-letter.pdf', 'Letter of support', 'Baku City Main Department of Culture', '30 October 2026', 'Supports the project after our presentation on 29 October 2026, and describes the prototype and my part in it. The department intends to open discussions about its further development. Any funding or partnership would need a formal agreement.'],
  beu: ['unimatch-baku-engineering-university.pdf', 'Confirmation of implementation', 'Baku Engineering University', '12 November 2026', 'Confirms that UniMatch was used in summer 2026 to evaluate about 623 international applicants and admit 207 students from 38 countries.'],
  nsu: ['unimatch-nakhchivan-state-university.pdf', 'Confirmation of implementation', 'Nakhchivan State University', '13 November 2026', 'Confirms that UniMatch helped evaluate more than 150 applications and admit 100 international students for 2026/2027.'],
  library: ['national-library-letter.pdf', 'Letter about the digitization project', 'Azerbaijan National Library', '18 November 2026', 'Confirms that Hasan Ismayilov and I completed the first phase: 500 newspaper issues from the early 1990s, with selected journals and brochures, now in the Library’s online archive.'],
  autism: ['autism-at-work-day-reference.pdf', 'Letter of reference supporting the initiative', 'Birge ve Saglam Public Union', '2 November 2026'],
  landau: ['landau-school-reference.pdf', 'School reference', 'Landau School', '14 September 2026'],
  english: ['recommendation-english-teacher.pdf', 'Recommendation letter', 'Erdman Huseyn, English teacher', '12 November 2026', 'A general recommendation for university. It also describes this workshop.'],
  maths: ['recommendation-mathematics-teacher.pdf', 'Recommendation letter', 'Emil Leznik, mathematics teacher', '19 November 2026'],
  aliyev: ['recommendation-khatai-aliyev.pdf', 'Recommendation letter', 'Khatai Aliyev', '2026']
};
// documents listed on a project's own page. Only list one here if it is about that project.
const PROJECT_DOCS = { regime: ['regime'], harvest: ['harvest'], 'tie-myself': ['tie'], unimatch: ['beu', 'nsu'], library: ['library'], sat: ['english'] };

// everything on documents.html: [document, what it is about, where to read more]. Add new documents here too.
const DOC_GROUPS = [
  ['Research and projects', 'research-and-projects', [
    ['regime', 'Look-ahead bias', 'regime.html'], ['harvest', 'From Harvest to Profit', 'harvest.html'], ['beu', 'UniMatch', 'unimatch.html'], ['nsu', 'UniMatch', 'unimatch.html'],
    ['tie', 'I Tie Myself', 'tie-myself.html'], ['library', 'National Library newspaper archive', 'projects.html?project=library'], ['autism', 'Autism at Work Day, a proposal', 'ideas.html#autism-at-work']]],
  ['Awards', 'awards', [
    ['aztuAward', 'Distinction in volunteer service and research', 'experience.html#recognition'], ['aztuCertificate', 'Distinction in volunteer service and research', 'experience.html#recognition'], ['cesd', 'Top 10, Economics Competition', 'experience.html#recognition']]],
  ['Internships', 'internships', [
    ['bse', 'Baku Stock Exchange', 'experience.html'], ['abb', 'ABB', 'experience.html'], ['mcdonalds', 'McDonald’s Azerbaijan', 'experience.html'], ['aztech', 'Aztech', 'experience.html']]],
  ['Events and volunteering', 'events', [
    ['eyba', 'European Young Bar Association conference', 'leadership.html#digital-safety'], ['judo', 'Judo World Championships, Baku', 'experience.html'], ['regatta', 'President Cup International Regatta', 'experience.html']]],
  ['School and recommendations', 'school', [
    ['landau', 'Landau School', 'about.html'], ['english', 'My English teacher', 'about.html#letters'], ['maths', 'My mathematics teacher', 'about.html#letters'], ['aliyev', 'An economics instructor', 'about.html#letters']]]
];

/* --------------------------------------------------------------------------
   Shared pieces
   -------------------------------------------------------------------------- */
const paperLink = cls => ext('assets/documents/' + DOCS.regime[0], 'Read the paper', cls);
const links = id => (LINKS[id] || PROJECT_DOCS[id] || []).length ? `<p class="link-row">${(LINKS[id] || []).map(([l, u], i) => ext(u, l, i ? 'link' : 'button')).join('')}${id === 'regime' ? paperLink('link') : PROJECT_DOCS[id] ? `<a class="link" href="#documents">Supporting document${PROJECT_DOCS[id].length > 1 ? 's' : ''}</a>` : ''}</p>` : '';
const docKind = f => /\.pdf$/.test(f) ? 'PDF' : 'photo';
const docLink = k => ext('assets/documents/' + DOCS[k][0], DOCS[k][1]);
// one line under an entry in a list
const docLines = (...keys) => keys.map(k => `<p class="doc">${docLink(k)}<span>${DOCS[k][2]}, ${DOCS[k][3]} (${docKind(DOCS[k][0])})</span></p>`).join('');
// the list on a project page
const docList = id => PROJECT_DOCS[id] ? `<section class="docs two" id="documents"><h2>${id === 'regime' ? 'The paper' : 'Supporting document' + (PROJECT_DOCS[id].length > 1 ? 's' : '')}</h2><ul class="ledger">${PROJECT_DOCS[id].map(k => `<li><time>${DOCS[k][3]}</time><div><h3>${docLink(k)}</h3><p class="role">${DOCS[k][2]} (${docKind(DOCS[k][0])})</p><p>${DOCS[k][4]}</p></div></li>`).join('')}</ul></section>` : '';
// a document as a picture of its first page, for documents.html
const docCard = ([k, about, url]) => { const [file, title, who, when] = DOCS[k]; return `<li class="doc-card"><a class="doc-open" href="assets/documents/${file}" target="_blank" rel="noopener"><span class="doc-page${/^(aztuCertificate|cesd)$/.test(k) ? ' flat' : ''}"><img src="assets/documents/thumbs/${file.replace(/\.\w+$/, '')}.webp" alt="" loading="lazy" decoding="async"></span><strong>${about}</strong><span class="doc-what">${k === 'regime' ? 'The full paper' : title}</span></a><p>${who}<br>${when}</p><p><a href="${url}">Read more<span class="sr"> about ${about}</span></a></p></li>`; };
const facts = p => `<dl class="facts">
  <div class="facts-main"><dt>My part</dt><dd>${p.part}</dd></div>
  <div><dt>Role</dt><dd>${p.role}</dd></div>
  ${p.withWho ? `<div><dt>With</dt><dd>${p.withWho}</dd></div>` : ''}
  <div><dt>Made</dt><dd>${p.made}</dd></div>
  <div><dt>${p.dates ? 'Dates' : 'Status'}</dt><dd>${p.dates || p.stage}</dd></div></dl>`;
const ask = id => QUESTIONS[id] ? `<section class="ask folio-exercise"><h2>${QUESTIONS[id][0]}</h2><details><summary>Show an answer</summary><p>${QUESTIONS[id][1]}</p></details></section>` : '';
const row = p => `<li><a class="row" href="${p.url}">${thumb(p)}<span class="row-text"><strong>${p.name}</strong><span>${p.line}</span></span><span class="row-meta">${p.concept ? '' : `<span>${p.role}</span>`}<span>${p.stage}</span></span></a></li>`;
const rows = list => `<ul class="rows">${list.map(row).join('')}</ul>`;
function moreProjects(p) {
  const i = PROJECTS.indexOf(p), n = PROJECTS.length;
  const next = [PROJECTS[(i + 1) % n], PROJECTS[(i + 2) % n]];
  return `<nav class="more" aria-label="More projects"><h2>Next on the loom</h2>${rows(next)}<p><a class="link" href="projects.html">See all projects</a></p></nav>`;
}
/* Work periods drawn as weeks, one stitch per week */
function weekChart(items, from, to) {
  const DAY = 864e5, a = Date.parse(from), total = Math.round((Date.parse(to) - a) / DAY / 7);
  const at = d => Math.floor((Date.parse(d) - a) / DAY / 7);
  const months = []; const cur = new Date(a);
  while (cur.getTime() < Date.parse(to)) {
    months.push([at(cur.toISOString().slice(0, 10)), cur.toLocaleString('en', { month: 'short', timeZone: 'UTC' }), cur.getUTCFullYear()]);
    cur.setUTCMonth(cur.getUTCMonth() + 1);
  }
  const W = total, H = items.length * 3;
  return `<figure class="weeks" role="img" aria-label="Timeline: ${items.map(i => i.name + ', ' + i.when).join('; ')}">
    <div class="weeks-body">${items.map(it => { const s = at(it.from), e = Math.max(s + 1, at(it.to) + 1); return `<div class="weeks-row"><span class="weeks-name">${it.name}</span><span class="weeks-track" style="--n:${total}"><i class="dye-${it.dye}" style="--k:${Math.min(total, e) - s};grid-column:${s + 1}/${Math.min(total + 1, e + 1)}"></i></span></div>`; }).join('')}
    <div class="weeks-row weeks-axis"><span></span><span class="weeks-track" style="--n:${total}">${months.map(([w, m, y], i) => `<b class="${i % 2 ? 'odd' : ''}" style="grid-column:${w + 1}/span 4">${m}</b>`).join('')}</span></div></div>
    <figcaption>One stitch is one week, September 2025 to October 2026.</figcaption></figure>`;
}

/* --------------------------------------------------------------------------
   Home
   -------------------------------------------------------------------------- */
const RUNNER = ['regime', 'harvest', 'library', 'juhuri', 'unimatch', 'purchase-schedules', 'tie-myself', 'aramizda', 'maaseh', 'twelfth-player',
  'sat', 'portfolio-lab', 'mathroutes', 'regional-archive', 'spark', 'early-finance', 'date', 'historical-fitness', 'history-club', 'rehabilitation'];
function carpet() {
  return `<section class="runner" aria-labelledby="runner-title">
    <h2 id="runner-title" class="sr">All projects, woven as one runner</h2>
    <div class="carpet"><div class="carpet-field">${RUNNER.map(id => {
      if (id === 'date') return `<span class="knot knot-date" title="Woven in 2026">${Weave.svg('date', 'madder')}</span>`;
      const p = byId(id); return `<a class="knot" href="${p.url}" data-id="${id}" aria-label="${p.name}">${Weave.svg(id, p.dye)}</a>`;
    }).join('')}</div></div>
    <div class="stage-slot"><div class="stage" id="stage"><div class="stage-layer">${stageRest()}</div></div></div></section>`;
}
/* The panel under the runner: real photos first, then the project's artwork.
   It uses small copies in assets/images/stage/ and falls back to the full photo if one is missing. */
const ART = {
  regime: () => `<div class="stage-chart"><p>How much better hindsight looks</p>${premiumChart(99)}</div>`,
  harvest: () => stageImg('assets/images/harvest-cover.svg'),
  library: () => stageImg('assets/images/covers/library.webp'), sat: () => stageImg('assets/images/covers/sat.webp'),
  mathroutes: () => stageImg('assets/images/covers/math-pattern.webp'), 'history-club': () => stageImg('assets/images/covers/history-club.webp')
};
const stageImg = (src, focus = '50% 50%', full = '') => `<img src="${src}" alt="" style="object-position:${focus}"${full ? ` onerror="this.onerror=null;this.src='${full}'"` : ''}>`;
const stagePhoto = p => p[0].includes('/') ? stageImg(p[0], p[3]) : stageImg('assets/images/stage/' + p[0].replace(/\.\w+$/, '.webp'), p[3] || '50% 35%', img(p[0]));
const stageMotif = p => `<div class="stage-motif">${Weave.svg(p.id, p.dye)}</div>`;
function stageTiles(p) {
  const tiles = (PHOTOS[p.id] || []).slice(0, 2).map(stagePhoto);
  if (ART[p.id]) tiles.push(ART[p.id]()); else if (COVERS[p.id]) tiles.push(stageImg('assets/images/' + COVERS[p.id][0]), stageMotif(p));
  return tiles;
}
const stageBody = (text, tiles) => `<div class="stage-text">${text}</div><div class="stage-tiles">${tiles.map((x, i) => `<div class="stage-tile" style="--i:${i}">${x}</div>`).join('')}</div>`;
const stageFor = p => stageBody(`<p class="stage-name"><a href="${p.url}">${p.name}</a></p><p>${p.line}</p><p class="stage-role">${p.concept ? p.stage : p.role}</p>`, stageTiles(p));
const stageRest = () => stageBody('<p class="stage-name">Every motif is a project.</p><p>Slide across the carpet to see the people and the work behind each one.</p>', [PHOTOS['portfolio-lab'][0], PHOTOS['tie-myself'][1], PHOTOS.library[0]].map(stagePhoto));
const PREMIUM = { 95: [['S&P 500', 15.3], ['FTSE 100', 14.6], ['Nikkei 225', 15.0], ['DAX', 14.7]], 99: [['S&P 500', 20.5], ['FTSE 100', 23.4], ['Nikkei 225', 24.2], ['DAX', 27.1]] };
function premiumChart(level) {
  return PREMIUM[level].map(([name, v]) => `<div class="pc-row"><span class="pc-name">${name}</span><span class="pc-bar" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--f:${Math.max(0, Math.min(1, v - i))}"></i>`).join('')}</span><span class="pc-val">${v.toFixed(1)}%</span></div>`).join('');
}
const feature = (id, media, title, text, cls) => { const p = byId(id); return `<article class="feature ${cls}"><a class="feature-media" href="${p.url}" tabindex="-1" aria-hidden="true">${media}</a><h3><a href="${p.url}">${title}</a></h3><p>${text}</p><p class="feature-part"><b>My part:</b> ${p.part}</p></article>`; };

function home() {
  return `<section class="hero"><div class="wrap hero-grid">
    <div class="hero-copy"><h1>I study how people decide before they know what comes next.</h1>
      <p class="hero-lead">I’m Nurlan Bayramli, a Grade 11 student in Baku. I test risk models that secretly see the future, help farmers compare buyers by what they will really be paid, and build tools and archives with other students.</p>
      <p class="link-row"><a class="button" href="#work">See selected work</a><a class="link" href="cv.html">Read my CV</a></p></div>
    <img class="hero-photo" src="${img('portrait-hero.jpg')}" width="1000" height="1241" alt="Nurlan speaking at a World Urban Forum podium in Baku"></div></section>
  <div class="wrap">${carpet()}</div>
  <section class="wrap block" id="work"><h2>Selected work</h2>
    <article class="flagship"><div class="flagship-text"><h3><a href="regime.html">Does look-ahead bias fake good risk forecasts?</a></h3>
        <p>Banks use Value-at-Risk to estimate how bad a bad day could be. We gave the same model two kinds of memory: one that knows only the past, and one that has already seen the future. Over 21 years and four stock markets, hindsight alone made the forecasts look up to 27% better.</p>
        <p class="feature-part"><b>My part:</b> ${byId('regime').part} The manuscript is submitted for review.</p>
        <p class="link-row"><a class="button button-light" href="regime.html">Read the study</a>${ext(LINKS.regime[0][1], 'Research code', 'link')}</p></div>
      <div class="premium"><p class="premium-title">How much better the forecast looks with hindsight</p>
        <div class="switch" role="group" aria-label="Confidence level"><button type="button" data-level="95" aria-pressed="false">95% VaR</button><button type="button" data-level="99" aria-pressed="true">99% VaR</button></div>
        <div id="premium-chart">${premiumChart(99)}</div><p class="premium-note">Each stitch is one percentage point of lower quantile loss. None of it would exist in real time.</p></div></article>
    <div class="features">
      ${feature('portfolio-lab', `<img src="${img('portfoliolab-tv-presentation.jpg')}" alt="" loading="lazy">`, 'PortfolioLab AI', 'Stocks from ten sectors can still sink together. PortfolioLab maps 503 companies to the economic forces they share. I presented it on Mədəniyyət TV.', 'wide')}
      ${feature('tie-myself', `<img src="${img('kelaghayi.jpg')}" alt="" loading="lazy">`, 'I Tie Myself', 'Tying a silk kəlağayı takes two steady hands. We made a prototype that fastens easily and leaves the silk uncut, for women going through cancer treatment.', 'narrow')}
      ${feature('unimatch', `<img src="${img('unimatch-market-sizing.jpg')}" alt="" loading="lazy">`, 'UniMatch', 'Two reviewers can read the same application differently. UniMatch organizes essays, grades and activities into one record, and leaves the decision to people. Two universities used it in their 2026 international admissions.', 'narrow')}
      ${feature('harvest', `<span class="media-weave dye-teal">${Weave.svg('harvest', 'teal')}</span>`, 'From Harvest to Profit', 'The highest price is not always the best offer. Transport, late payment and spoilage can eat the difference. Our toolkit began with five households and grew to about 30 farmers, and won first place at the Agrarian Innovation Center’s Qusar bootcamp.', 'wide')}
    </div>
    <p class="after"><a class="link" href="projects.html">See all ${PROJECTS.length} projects</a></p></section>
  <section class="band"><div class="wrap band-grid"><h2>Work you can count</h2><ul class="counts">
      <li><b>5,283</b><span>trading days of S&amp;P 500 forecasts tested in the look-ahead study</span></li>
      <li><b>503</b><span>companies mapped to shared economic forces in PortfolioLab</span></li>
      <li><b>500</b><span>newspaper issues from the early 1990s digitized</span></li>
      <li><b>350</b><span>beginners taught how fees change an investment</span></li>
      <li><b>30</b><span>farmers, approximately, reached with the buyer-comparison toolkit</span></li>
      <li><b>20</b><span>teen mentors trained to teach maths to children with ADHD</span></li></ul></div></section>
  <section class="wrap block two"><div><h2>Economics, history, philosophy</h2></div><div class="prose">
      <p>Economics helps me trace incentives and trade-offs. History shows how societies carry the past into the present. Philosophy asks what counts as progress, and who it should benefit.</p>
      <p>I like the places where the three meet: a new republic in 1918 choosing between an army and recognition, a family deciding which buyer to trust, a model that looks clever because it has read tomorrow’s newspaper.</p>
      <p><a class="link" href="about.html">More about me</a></p></div></section>
  <section class="wrap block two" id="now"><div><h2>What I’m working on now</h2><p class="muted">Updated December 2026</p></div>
    <ul class="now"><li><h3><a href="regime.html">Look-ahead bias</a></h3><p>The manuscript is submitted for review. The open question: our honest regime model did not beat a standard GARCH-t benchmark, so what is spotting a regime in real time really worth?</p></li>
      <li><h3><a href="portfolio-lab.html">PortfolioLab AI</a></h3><p>Our scores beat sector labels on 55% of days, short of the 60% we had set in advance. Next we compare them with human scoring.</p></li>
      <li><h3><a href="projects.html?project=twelfth-player">The Twelfth Player</a></h3><p>We are designing the football scenarios and the statistics before we recruit anyone.</p></li></ul></section>
  <section class="wrap block"><h2>In public</h2><div class="strip">
      ${figure('wuf-tanzania-meeting.jpg', 'Nurlan in conversation at a World Urban Forum stand', 'At the Tanzania stand, World Urban Forum, Baku, May 2026')}
      ${figure('tie-myself-team-new.jpg', 'Five students presenting beside a projected slide', 'Presenting I Tie Myself with the team')}
      ${figure('economics-olympiad.jpg', 'Nurlan holding a certificate between two CESD representatives', 'Top 10 in the 2025 CESD Economics Competition')}</div>
    <p class="after"><a class="link" href="experience.html">Experience and recognition</a></p></section>`;
}

/* --------------------------------------------------------------------------
   Inner pages
   -------------------------------------------------------------------------- */
const RECOGNITION = [
  ['December 2026', 'Distinction in Volunteer Service and Independent Research', 'Azerbaijan Technical University. For a year of volunteering with the SABAH.city innovation community, and for research on urban mobility in Baku.', 'research.html#urban-mobility', ['aztuAward', 'aztuCertificate']],
  ['August 2026', 'First place, Qusar bootcamp', 'Agrarian Innovation Center. For From Harvest to Profit, with an individual AZN 5,000 prize for each of us.', 'harvest.html', ['harvest']],
  ['2026', 'Youth Foundation grant', 'Azerbaijan Youth Foundation funding for Aramızda.', 'projects.html?project=aramizda'],
  ['June 2025', 'Top 10, Economics Competition', 'Center for Economic and Social Development (CESD), non-English section.', '', ['cesd']],
  ['2026', 'On national television', 'Presented PortfolioLab AI and MathRoutes on Mədəniyyət TV.', 'portfolio-lab.html']
];
const recognition = () => `<ul class="ledger">${RECOGNITION.map(([d, t, s, u, k]) => `<li><time>${d}</time><div><h3>${u ? `<a href="${u}">${t}</a>` : t}</h3><p>${s}</p>${k ? docLines(...k) : ''}</div></li>`).join('')}</ul>`;
const JOBS = [
  { name: 'Baku Stock Exchange', doc: 'bse', title: 'Commerce Department intern', when: '3 July to 30 September 2026', from: '2026-07-03', to: '2026-09-30', dye: 'indigo', text: 'I supported corporate outreach and events, did market research, and analyzed information for business development. I also found inconsistencies in working materials and recommended corrections.' },
  { name: 'ABB', doc: 'abb', title: 'Banking intern, Airport Branch', when: '1 April to 30 June 2026', from: '2026-04-01', to: '2026-06-30', dye: 'madder', text: 'I supported customers and branch staff. My simulator, <a href="projects.html?project=purchase-schedules">FeeLens</a>, uses the bank’s brokerage fees.' },
  { name: 'McDonald’s Azerbaijan', doc: 'mcdonalds', title: 'Operations intern', when: '12 January to 20 March 2026', from: '2026-01-12', to: '2026-03-20', dye: 'weld', text: 'I spent a month in the central office and a month in a restaurant, trained in hospitality and problem solving, and took part in three social-impact initiatives and two charity events that reached more than 300 children.' },
  { name: 'Aztech', doc: 'aztech', title: 'Intern, Azerbaijan Technologies', when: '1 October to 28 November 2025', from: '2025-10-01', to: '2025-11-28', dye: 'walnut', text: 'I helped with IT support, invoices, expense records and client questions.' }
];
const STUDY = { name: 'Diplomacy course', when: '7 September 2025 to 11 January 2026', from: '2025-09-07', to: '2026-01-11', dye: 'sky' };

const PAGES = {
  'about.html': { title: 'About me', dye: 'madder', motif: 'spark', lead: 'I’m a Grade 11 student at Landau School in Baku. I like questions that connect people and systems.', body: () => `
    <div class="wrap"><section class="block two first"><figure class="photo about-photo"><img src="${img('wuf-speaking.jpg')}" alt="Nurlan speaking at the World Urban Forum"><figcaption>World Urban Forum, Baku, May 2026</figcaption></figure><div class="prose">
      <h2>How I got here</h2><p>I have been curious about the past for as long as I can remember: why societies change, and how ordinary people made choices inside them. In grade nine that curiosity met a share offering. I read the documents, learned how dividends work, and saw that a market is also a history of people deciding with incomplete information.</p>
      <p>Since then I have moved between research and practice. I started a history club at school, compared buyers with farmers, worked inside a stock exchange, a bank and a restaurant company, and helped write a paper about models that look better than they are.</p>
      <p>I speak Azerbaijani, English and Russian. I work in Python, JavaScript and React.</p></div></section>
    <section class="block" id="american-year"><div class="two"><h2>A year in the United States</h2><div class="prose"><p>As a child, I spent a year in the United States. I remember it through little things: a classroom that made every student feel seen, new places to explore, a snowy day, and the people who welcomed me into their routines.</p><p>I hope to carry that feeling forward. If I have the chance to study there, I want to bring a perspective shaped by the places and people I come from, and learn from the people around me. The best kind of exchange is mutual.</p></div></div>
      <div class="strip strip-4">${figure('us-school-star.jpg', 'Nurlan as a child beside his classroom Super Star board', 'The board my classroom made for me')}${figure('us-penn-state.jpg', 'Nurlan as a child at a Penn State computer lab', 'A visit to Penn State')}${figure('us-school-friend.jpg', 'Nurlan as a child with a school friend', 'With a friend from school')}${figure('us-winter.jpg', 'Nurlan as a child throwing a snowball', 'Winter')}</div></section>
    <section class="block two"><h2>Schools</h2><div><ul class="ledger">
        <li><time>2024 to now</time><div><h3>Landau School, Baku</h3><p>Grade 11, graduating in 2027. GPA 5/5, and expected to graduate with honours. SAT 1480 superscore: 760 Math, 720 Reading and Writing.</p>${docLines('landau')}</div></li>
        <li><time>2020 to 2024</time><div><h3>Tofiq Ismayilov School-Lyceum No. 6, Baku</h3></div></li>
        <li><time>2019 to 2020</time><div><h3>School No. 10, Mingachevir</h3></div></li>
        <li><time>2016 to 2020</time><div><h3>Tofiq Ismayilov School-Lyceum No. 6, Baku</h3></div></li></ul></div></section>
    <section class="block two" id="letters"><div><h2>Letters of recommendation</h2><p class="muted">General letters for university applications.</p></div><ul class="ledger">
        <li><time>English</time><div><h3>Erdman Huseyn</h3><p>My English teacher at Landau School from Grade 9 to Grade 11.</p>${docLines('english')}</div></li>
        <li><time>Mathematics</time><div><h3>Emil Leznik</h3><p>My mathematics teacher at Landau School for three years.</p>${docLines('maths')}</div></li>
        <li><time>Economics</time><div><h3>Khatai Aliyev</h3><p>Associate instructor in the Department of Economics at Indiana University Bloomington. We have talked about my study plans and my interest in financial markets.</p>${docLines('aliyev')}</div></li></ul></section>
    <section class="block two" id="interests"><div><h2>Outside the projects</h2>${figure('finish-line.jpg', 'Nurlan wearing a finisher’s medal after a race', 'After a race in Baku', 'small')}</div><div class="prose">
      <h3>Music</h3><p>I listen to alternative, nu metal and industrial music, especially when it borrows from regional sounds. I’m a beginner at sound design and production.</p>
      <h3>Movement</h3><p>Fitness, martial arts and endurance events.</p>
      <h3>Helping at events</h3><p>I volunteered at the Judo World Championships in Baku and the President Cup regatta, and for several years at a shelter.</p></div></section></div>` },

  'research.html': { title: 'Research', dye: 'indigo', motif: 'regime', lead: 'I’m interested in results that look better than they are, and in how you can tell.', body: () => `
    <div class="wrap"><section class="block first" id="regime"><div class="two"><h2>Does look-ahead bias fake good risk forecasts?</h2><div class="prose"><p>Value-at-Risk estimates a loss that should be exceeded only rarely. We compared a Hidden Markov Model that uses only the past with versions that have seen the future, on the S&amp;P 500, FTSE 100, Nikkei 225 and DAX.</p><p>Hindsight cut the measured loss by about 15% at the 95% level and by 20 to 27% at the 99% level. Most of that came from knowing which market regime was active, which nobody knows on the day.</p><p class="link-row"><a class="button" href="regime.html">Read the full study</a>${paperLink('link')}${ext(LINKS.regime[0][1], 'Research code', 'link')}</p></div></div><div id="slot-hindsight"></div></section>
    <section class="block" id="portfoliolab"><div class="two"><h2>Different stocks, same risks?</h2><div class="prose"><p>PortfolioLab AI looks beneath sector labels for shared forces such as interest rates, oil prices, Chinese demand and AI investment. In 2,000 random ten-stock portfolios, the number of sectors told us almost nothing about the number of forces: the correlation was -0.03.</p><p class="link-row"><a class="button" href="portfolio-lab.html">Read about PortfolioLab</a>${ext(LINKS['portfolio-lab'][0][1], 'Open the tool', 'link')}</p></div></div><div id="slot-exposure"></div></section>
    <section class="block two"><h2>What I try to hold myself to</h2><div class="prose"><h3>Set the bar before looking</h3><p>PortfolioLab’s threshold was 60% of days. The scores reached 55%, so we say it fell short.</p><h3>Make cheating impossible</h3><p>The look-ahead code has 25 automated tests, including one that checks the honest model never touches future data.</p><h3>Report the boring winner</h3><p>Our honest regime model did not beat GARCH-t, a standard benchmark. That belongs in the paper too.</p></div></section>
    <section class="block two" id="urban-mobility"><h2>Traffic and air in Baku</h2><div class="prose"><p>On my own initiative, I studied traffic congestion in Baku and what it does to air quality, emissions and the time people spend traveling. I looked at how smart-city technologies could ease the pressure, and how green investment could pay for lasting improvements.</p><p>Azerbaijan Technical University recognized this research, together with my volunteering, in December 2026.</p>${docLines('aztuAward', 'aztuCertificate')}</div></section>
    <section class="block"><h2>More research</h2>${rows(['rehabilitation', 'twelfth-player', 'early-finance'].map(byId))}</section></div>` },

  'projects.html': { title: 'Projects', dye: 'teal', motif: 'harvest', lead: `${PROJECTS.length} projects, grouped by what they are for. Each page says what I did and where the project stands.`, body: () => `
    <div class="wrap">${['Research', 'Tools people can use', 'Culture and language', 'Teaching and leadership', 'Concepts'].map((g, i) => `<section class="block group ${i ? '' : 'first'}" id="${g.toLowerCase().replace(/\s+/g, '-')}"><div><h2>${g}</h2>${g === 'Concepts' ? '<p class="muted">Ideas I am still working out. Nothing here is a finished product. <a href="ideas.html#autism-at-work">Autism at Work Day</a>, a proposal with Ilyas Taghiyev, is on the Ideas page.</p>' : ''}</div>${rows(PROJECTS.filter(p => p.group === g).sort((a, b) => !!PHOTOS[b.id] - !!PHOTOS[a.id]))}</section>`).join('')}</div>` },

  'experience.html': { title: 'Experience', dye: 'walnut', motif: 'rehabilitation', lead: 'Four internships in one year, and what else I was doing at the time.', body: () => `
    <div class="wrap"><section class="block first"><h2 class="sr">Timeline</h2>${weekChart([...JOBS, STUDY, { name: 'From Harvest to Profit', when: 'September 2025 to August 2026', from: '2025-09-12', to: '2026-08-15', dye: 'teal' }].sort((a, b) => a.from < b.from ? -1 : 1), '2025-09-01', '2026-10-31')}</section>
    <section class="block two"><h2>Internships</h2><ul class="ledger">${JOBS.map(j => `<li><time>${j.when}</time><div><h3>${j.name}</h3><p class="role">${j.title}</p><p>${j.text}</p>${docLines(j.doc)}</div></li>`).join('')}</ul></section>
    <section class="block two" id="recognition"><h2>Recognition</h2>${recognition()}</section>
    <section class="block two" id="diplomacy"><div><h2>Courses and bootcamps</h2>${figure('project-recognition.jpg', 'Nurlan holding his diplomacy course certificate beside Fikrət Paşayev', 'Completing the diplomacy course with Dr. Fikrət Paşayev', 'small')}</div><ul class="ledger">
        <li><time>September 2025 to January 2026</time><div><h3>Art of Diplomacy and International Relations</h3><p>Nine Senses Academy, with Dr. Fikrət Paşayev. Course completed.</p></div></li>
        <li><time>August 2026</time><div><h3>Agrarian Innovation Center bootcamp, Qusar</h3><p>Two days, ending in first place for <a href="harvest.html">From Harvest to Profit</a>.</p></div></li>
        <li><time>October 2025</time><div><h3>Startup meeting, Ministry of Agriculture</h3><p>Baku.</p></div></li>
        <li><time>September 2025</time><div><h3>Precision-agriculture bootcamp, Shamakhi</h3><p>Agrarian Innovation Center.</p></div></li></ul></section>
    <section class="block two"><h2>Events and volunteering</h2><ul class="ledger">
        <li><time>4 to 11 October 2026</time><div><h3>Judo World Championships, Baku</h3><p>Volunteer in event delivery and coordination, Azerbaijan Judo Federation.</p>${docLines('judo')}</div></li>
        <li><time>8 to 11 October 2026</time><div><h3>European Young Bar Association conference</h3><p>Youth speaker and workshop co-leader. <a href="leadership.html#digital-safety">Read about the talk</a>.</p>${docLines('eyba')}</div></li>
        <li><time>May 2026</time><div><h3>World Urban Forum, Baku</h3><p>Took part in the thirteenth session, 17 to 22 May.</p></div></li>
        <li><time>27 April to 1 May 2026</time><div><h3>President Cup International Regatta</h3><p>Organizational volunteer, Azerbaijan Water Sports Federation. More than 100 athletes from 20 countries raced in Mingachevir, Agdara and Tartar.</p>${docLines('regatta')}</div></li>
        <li><time>2026</time><div><h3>SABAH.city innovation community</h3><p>A year of volunteering, helping guests, startup founders and organizers at Baku ID, the SOCAR Hackathon, NEXUS AI Launch Edition, the NETTY award ceremony and Career Fair.</p>${docLines('aztuAward')}</div></li></ul></section>
    <section class="block"><div class="strip">${figure('world-urban-forum-stage.jpg', 'Nurlan in front of the World Urban Forum sign', 'World Urban Forum, thirteenth session')}${figure('conference.jpg', 'Nurlan in front of a conference banner', 'At a regional conference in Baku')}${figure('economics-olympiad.jpg', 'Nurlan with CESD representatives and his certificate', 'CESD Economics Competition, June 2025')}</div></section></div>` },

  'leadership.html': { title: 'Leadership', dye: 'indigo', motif: 'history-club', lead: 'Mostly, it means making a room where other people start talking.', body: () => `
    <div class="wrap"><section class="block first two" id="history-club"><div><h2>Landau School History Club</h2>${figure('history-club.jpg', 'Students leaning over a table during a group activity', 'A History Club activity', 'small')}</div><div class="prose"><p>I founded the club in grade 10 so students could explore history beyond the curriculum. Around 20 of us meet for weekly seminars. I plan the meetings and choose readings, and members take turns to research, present and moderate.</p>
        <p>One meeting started with a single question. I split the club into two delegations and gave them the same problem.</p></div></section>
    <section class="debate" aria-labelledby="debate-title"><h2 id="debate-title">It is 1918. Azerbaijan has just declared independence. What do you do first?</h2>
      <div class="debate-choice" role="group" aria-label="Choose a side"><button type="button" data-side="army" aria-pressed="false">Build an army</button><button type="button" data-side="recognition" aria-pressed="false">Seek recognition</button></div>
      <p class="debate-reply" id="debate-reply" aria-live="polite">Choose a side, and the other delegation will answer you.</p></section>
    <section class="block two" id="digital-safety"><h2>Digital safety, from childhood</h2><div class="prose"><p>From 8 to 11 October 2026, Jamal Naghizade and I were invited youth speakers at the European Young Bar Association’s autumn conference in Baku, organized with the Bar Association of Azerbaijan. We were selected after interviews, through a process that involved 28 schools.</p><p>Our talk, “Digital Safety Begins in Childhood”, covered passwords, verification codes, bank-card details, suspicious links, online fraud, privacy, and when to ask an adult for help. We also co-led a practical workshop for trainers on explaining these ideas clearly.</p><p>My section was about protecting information and recognizing threats. Jamal’s was about cyberbullying, personal boundaries and asking for support. The Bar Association has invited us to run training sessions at its Training Centre in 2027.</p>${docLines('eyba')}</div></section>
    <section class="block two"><h2>Teaching other people to teach</h2><div class="prose"><p>In <a href="projects.html?project=mathroutes">MathRoutes</a>, I trained 20 teen mentors to run maths activities for children with ADHD. In <a href="projects.html?project=spark">Spark</a>, I took over a four-person team less than two weeks before the deadline, and we finished.</p><p>At school I have helped with student-president campaigns through communication and public speaking.</p></div></section>
    <section class="block"><div class="strip strip-2">${figure('history-club-2.jpg', 'Students in a discussion around laptops and a whiteboard', 'Working through a problem together')}${figure('wuf-tanzania-meeting.jpg', 'Nurlan in conversation at the Tanzania stand', 'At the World Urban Forum’s Tanzania stand')}</div></section></div>` },

  'ideas.html': { title: 'Ideas', dye: 'weld', motif: 'historical-fitness', lead: 'Concepts I am still working out. None of these is a finished product.', body: () => `
    <div class="wrap">${['regional-archive', 'historical-fitness', 'maaseh'].map((id, i) => { const p = byId(id); return `<section class="block two ${i ? '' : 'first'}" id="${id === 'regional-archive' ? 'digital-archive' : id}"><div><h2>${p.name}</h2></div><div class="prose"><p>${p.story}</p><div class="slot" data-idea="${id}"></div><p><a class="link" href="${p.url}">Open the concept</a></p></div></section>`; }).join('')}
    <section class="block two" id="autism-at-work"><div><h2>Autism at Work Day</h2><p class="muted">A proposal, with Ilyas Taghiyev.</p></div><div class="prose"><p>Ilyas and I proposed a day when autistic job seekers and companies in Baku could meet at Kashalata Café, the inclusive café run by Birge ve Saglam Public Union. Candidates would try short tasks from real jobs, see interview questions in advance, and prepare a one-page profile of their strengths. Whether to disclose a diagnosis would be each person’s own choice.</p><p>The plan includes a free guide in Azerbaijani for employers. Birge ve Saglam supports the initiative with its team’s experience, the café as a place to hold it, and introductions to employers.</p>${docLines('autism')}</div></section>
    <section class="block two" id="spark"><h2>Where ideas get tested: Spark</h2><div class="prose"><p>${byId('spark').story}</p></div></section></div>` },

  'documents.html': { title: 'Documents', dye: 'walnut', motif: 'library', lead: 'Letters, certificates and papers from my projects, internships and school, all in one place.', body: () => `
    <div class="wrap">${DOC_GROUPS.map(([h, id, list], i) => `<section class="block${i ? '' : ' first'}" id="${id}"><h2>${h}</h2><ul class="doc-grid">${list.map(docCard).join('')}</ul></section>`).join('')}</div>` },

  'contact.html': { title: 'Links', dye: 'sky', motif: 'aramizda', lead: 'Demos you can try, code you can read, and pages other people run.', body: () => `
    <div class="wrap">${CONTACT_EMAIL ? `<section class="block first two"><h2>Write to me</h2><div class="prose"><p>I’m glad to hear from researchers, teachers and students, especially about risk models, economic history, or tools for people who are usually left out.</p><p><a class="button" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p></div></section>` : ''}
    ${[['Try it', [['unimatch', 0], ['portfolio-lab', 0], ['aramizda', 0], ['juhuri', 0]]], ['Read the code', [['regime', 0], ['portfolio-lab', 2]]], ['Watch and browse', [['portfolio-lab', 1], ['library', 0]]]].map(([h, l], i) => `<section class="block two ${i || CONTACT_EMAIL ? '' : 'first'}"><h2>${h}</h2><ul class="rows rows-links">${l.map(([id, n]) => { const p = byId(id), k = LINKS[id][n]; return `<li><a class="row" href="${k[1]}" target="_blank" rel="noopener">${Weave.svg(id, p.dye)}<span class="row-text"><strong>${k[0]}</strong><span>${p.name}</span></span></a></li>`; }).join('')}</ul></section>`).join('')}</div>` },

  'cv.html': { title: 'Curriculum vitae', dye: 'indigo', motif: 'date', lead: 'Two pages when printed.', plain: true, body: () => `
    <div class="wrap cv"><p class="cv-actions"><button type="button" class="button" id="print">Print or save as PDF</button></p>
    <header class="cv-name"><h2>Nurlan Bayramli</h2><p>Baku, Azerbaijan. www.nurlanbayramli.com${CONTACT_EMAIL ? '. ' + CONTACT_EMAIL : ''}</p></header>
    ${cvPart('Education', [['2024 to now', 'Landau School, Baku', 'Grade 11, graduating in 2027. GPA 5/5, expected to graduate with honours. SAT 1480 superscore (760 Math, 720 Reading and Writing).'], ['2025 to 2026', 'Art of Diplomacy and International Relations', 'Nine Senses Academy. Course completed January 2026.']])}
    ${cvPart('Research', ['regime', 'portfolio-lab', 'rehabilitation', 'twelfth-player'].map(id => { const p = byId(id); return [p.stage, p.name, `${p.role}. ${p.part}`]; }).concat([['Recognized December 2026', 'Urban mobility in Baku', 'Independent research on traffic congestion, air quality, emissions and travel time.']]))}
    ${cvPart('Experience', JOBS.map(j => [j.when, j.name, `${j.title}. ${j.text.replace(/<[^>]+>/g, '')}`]))}
    ${cvPart('Projects', ['harvest', 'unimatch', 'aramizda', 'tie-myself', 'purchase-schedules', 'library', 'juhuri'].map(id => { const p = byId(id); return [p.dates || p.stage, p.name, `${p.role}. ${p.part}`]; }))}
    ${cvPart('Leadership and teaching', [['Grades 10 and 11', 'Landau School History Club', 'Founder and leader. ' + byId('history-club').part], ['October 2026', 'European Young Bar Association conference', 'Youth speaker, “Digital Safety Begins in Childhood”, and workshop co-leader. Selected through a process involving 28 schools.'], ['20 mentors', 'MathRoutes', 'Founder. ' + byId('mathroutes').part]])}
    ${cvPart('Recognition', RECOGNITION.map(r => [r[0], r[1], r[2]]))}
    ${cvPart('Volunteering', [['October 2026', 'Judo World Championships, Baku', 'Event delivery and coordination.'], ['April to May 2026', 'President Cup International Regatta', 'Organizational volunteer.'], ['2026', 'SABAH.city innovation community', 'Volunteer at five events, including Baku ID and the SOCAR Hackathon.'], ['Several years', 'Shelter volunteering', 'The experience behind Aramızda.']])}
    ${cvPart('Skills', [['Languages', 'Azerbaijani, English, Russian', ''], ['Technical', 'Python, JavaScript, React, AI and API integration', 'Financial data analysis and quantitative research.']])}</div>` },

  /* ---- case studies: `visuals-*.js` adds the interactive charts ---- */
  'regime.html': { project: 'regime', title: 'Does look-ahead bias fake good risk forecasts?', lead: 'A risk model can look excellent because it has quietly seen the future. We measured how much of its skill disappears when it hasn’t.', body: () => `
    <div class="prose"><h2>The question</h2><p>Financial institutions use Value-at-Risk (VaR) to estimate a loss that should be exceeded only at a chosen rate. We asked how much of a model’s apparent skill is real forecasting, and how much comes from accidentally using information from the future.</p><p>Look-ahead bias appears when later data affects how a model is fitted, or how it labels a market regime, even though nobody had that data on the day. A backtest can then promise far more than the model would deliver.</p>
    <h2>Four versions of one model</h2><p>We compared an honest Hidden Markov Model that uses only past information; a version whose parameters are trained on the full sample; and two retrospective versions that also use later data to identify regimes. The benchmarks are historical simulation and GARCH-t.</p><p>The data covers daily prices for the S&amp;P 500, FTSE 100, Nikkei 225 and DAX. The code repository holds data from 1990 to 2025, and forecasts are evaluated from 2005 to 2025.</p>
    <h2>What we found</h2><p>Models that could see the future reduced measured forecast error by about 15% at 95% VaR and by 20 to 27% at 99% VaR. Most of that came from knowing which regime was active. The honest model did not beat GARCH-t.</p><p>So the result is a warning about method. Hindsight can make a model look strong while its real-time edge is small. The code includes 25 automated tests, and one of them checks that the honest model never touches future data.</p></div>` },
  'portfolio-lab.html': { project: 'portfolio-lab', title: 'Different stocks, same risks?', lead: 'PortfolioLab AI looks beneath sector labels for the economic forces that a portfolio really depends on.', body: () => `
    <div class="prose"><h2>Why sectors can mislead</h2><p>A portfolio can hold companies from several sectors and still depend on the same few forces: interest rates, oil prices, Chinese demand or investment in AI. PortfolioLab maps those forces next to the usual sector labels.</p><p>We analyzed all 503 companies in the S&amp;P 500, with prices up to 26 October 2026. AI drafts an exposure score from each company’s annual report. We then compare the scores with market signals, simulated portfolios, and events such as earnings.</p>${shot('portfolio-lab', 1)}
    <h2>Early evidence, with limits</h2><p>Across 2,000 random ten-stock portfolios, the number of sectors and the number of underlying forces had a correlation of -0.03. The scores had a median rank correlation of 0.28 with market signals, across 11 measurable forces.</p><p>The scores explained 15.5% of differences in stock returns, against 13.2% for sector labels. They did better on 55% of days, short of the 60% threshold we had set in advance. Comparing the scores with human scoring, and a randomized study of investor decisions, are still to come.</p>
    <p class="note">PortfolioLab is a research tool. It is not an investment strategy and it does not promise returns.</p></div>` },
  'harvest.html': { project: 'harvest', title: 'From Harvest to Profit', lead: 'The buyer with the highest price is not always the one who pays the most.', body: () => `
    <div class="prose"><h2>Compare what remains</h2><p>Transport, packaging, delayed payment, market fees, rejected produce and spoilage all change what a small farmer takes home. We made Azerbaijani-language materials that put those costs beside the advertised price.</p><p>We began with five farming households and grew to about 30 farmers. After the workshops we stayed in touch every month for six months, and wrote three to five anonymized case studies. The toolkit has a farm ledger, an Excel cost calculator, a seasonal cash-flow template, a buyer comparison, worked examples, and a report on results and limits.</p><p>Farid Azizov led the ledger, calculator and cash-flow template, including how to count household withdrawals and unpaid family labor. I led farmer outreach, market research and the buyer comparison.</p>
    <h2>Milestones</h2><p>We joined the Agrarian Innovation Center’s precision-agriculture bootcamp in Shamakhi in September 2025 and a Ministry of Agriculture startup meeting that October. At the Qusar bootcamp in August 2026 we won first place, and each of us received an AZN 5,000 prize. A letter of appraisal followed in October.</p></div>` },
  'tie-myself.html': { project: 'tie-myself', title: 'I Tie Myself', lead: 'Changing how a kəlağayı fastens, without changing what it means.', body: () => `
    <div class="two-col"><div class="prose"><h2>A knot that takes two steady hands</h2><p>The kəlağayı is Azerbaijan’s traditional silk headscarf. For women living with fatigue, limited movement or sensitive skin during cancer treatment, tying one can be hard. We are developing a discreet fastening that lets them put it on independently.</p><p>I led outreach, connecting the team with artisans, specialists and institutions. Their advice was firm: do not cut the silk, and do not spoil its drape. That led us to a smooth fastening that leaves the fabric whole.</p>
    <h2>Where it stands</h2><p>We have a physical prototype and specialist feedback. We presented it to the Baku City Main Department of Culture on 29 October 2026, and the department wrote a letter supporting its further development. Next come voluntary, consent-based tests of comfort, stability, washing and appearance.</p><p>The art of the kəlağayı has been on UNESCO’s Intangible Cultural Heritage list since 2014. That listing is for the tradition, not for our project.</p><p class="note">I Tie Myself is not a medical device and makes no clinical claims.</p></div>
    <aside>${shot('tie-myself', 1)}</aside></div>` },
  'unimatch.html': { project: 'unimatch', title: 'UniMatch', lead: 'Helps admissions teams see the evidence in an application clearly, and leaves the decision to them.', body: () => `
    <div class="two-col"><div class="prose"><h2>Make the evidence easier to review</h2><p>An application is a pile of different things: grades, essays, activities, supporting documents. UniMatch uses AI to organize them into one consistent, transparent record that a reviewer can check.</p><p>I started the project and led its design, coordinated the team, and worked on the evaluation workflow. University admissions staff have tested it.</p><p class="note">AI should assist admissions reviewers. It should not replace their judgment.</p>
    <h2>In use at two universities</h2><p>Baku Engineering University used UniMatch in summer 2026 to evaluate about 623 international applicants, and admitted 207 students from 38 countries. Its admission officers kept their role in the final decisions.</p><p>At Nakhchivan State University I demonstrated the system to the admissions staff and helped put it in place. It was used for more than 150 applications, and the university admitted 100 international students for 2026/2027.</p>
    <h2>Where it stands</h2><p>The public version is a working demo, and we are still developing it. Both universities want to continue the work with me. The longer aim is review that is more structured, more transparent, and more efficient.</p></div>
    <aside>${shot('unimatch', 1)}</aside></div>` }
};
function cvPart(title, items) {
  return `<section class="cv-part"><h3>${title}</h3><ul>${items.map(([d, t, s]) => `<li><span>${d}</span><div><strong>${t}</strong>${s ? `<p>${s}</p>` : ''}</div></li>`).join('')}</ul></section>`;
}

/* --------------------------------------------------------------------------
   Small project pages (projects.html?project=…)
   -------------------------------------------------------------------------- */
function studio(p) {
  const c = COVERS[p.id], f = PANELS[p.id], real = PHOTOS[p.id] || [];
  const lead = real[1] ? shot(p.id, 1) : c && !real.length ? `<figure class="photo"><img src="assets/images/${c[0]}" alt="${c[1]}"></figure>` : '';
  const gallery = p.id === 'mathroutes' ? `<section class="block"><h2>Inside a session</h2><div class="strip strip-4">${[[1, 'Working through activity sheets'], [2, 'Introducing a worksheet'], [4, 'A group activity in the courtyard'], [5, 'Continuing outdoors']].map(([n, t]) => figure(`assets/images/covers/session-${n}.webp`, t, t)).join('')}</div></section>` : '';
  return `<div class="wrap project-studio">${facts(p)}
    <section class="studio-intro ${lead ? 'two ' : ''}block first">${lead}<div class="prose"><h2>What it is</h2><p>${p.story}</p>${links(p.id)}</div></section>
    ${gallery}${real[2] ? `<section class="block"><div class="strip strip-n1">${shot(p.id, 2)}</div></section>` : ''}
    ${f ? `<section class="studio-viewer"><div class="switch studio-switch" role="group" aria-label="Explore the project">${f.map(([l], i) => `<button type="button" data-frame="${i}" aria-pressed="${i === 0}">${l}</button>`).join('')}</div>${f.map(([, a, b], i) => `<div class="studio-frame" data-panel="${i}" ${i ? 'hidden' : ''}><strong dir="auto">${a}</strong><p>${b}</p></div>`).join('')}</section>` : '<div class="studio-viewer" hidden></div>'}
    ${ask(p.id)}${docList(p.id)}${moreProjects(p)}</div>`;
}

/* --------------------------------------------------------------------------
   Render
   -------------------------------------------------------------------------- */
const main = document.querySelector('#app');
const query = new URLSearchParams(location.search).get('project');
const OLD = { harvest: 'harvest.html', 'harvest-detail': 'harvest.html', tie: 'tie-myself.html', 'tie-detail': 'tie-myself.html', unimatch: 'unimatch.html', 'unimatch-detail': 'unimatch.html', 'family-research': 'projects.html?project=early-finance' };
const activeProject = pageFile === 'projects.html' && query ? byId(query) : null;
if (activeProject && !activeProject.url.startsWith('projects.html')) location.replace(activeProject.url);
if (pageFile === 'projects.html' && !query && location.hash) {              // bookmarks from earlier versions
  const h = location.hash.slice(1), p = byId(h);
  if (OLD[h]) location.replace(OLD[h]); else if (p) location.replace(p.url);
}

function pageHead(title, lead, dye, motif, back, photo) {
  const side = photo ? `<figure class="head-photo"><span><img src="${photoUrl(photo)}" alt="${photo[1]}" style="object-position:${photo[3]}">${Weave.svg(motif, dye)}</span><figcaption>${photo[2]}</figcaption></figure>` : Weave.svg(motif, dye, 'motif head-motif');
  return `<section class="page-head ground-${dye}"><div class="wrap head-grid${photo ? ' with-photo' : ''}"><div>${back ? `<p class="back"><a href="${back[0]}">${back[1]}</a></p>` : ''}<h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div>${side}</div></section>`;
}
function setMeta(title, desc) {
  document.title = title + ' | Nurlan Bayramli';
  const put = (s, v) => { const m = document.querySelector(s); if (m && v) m.content = v; };
  put('meta[name="description"]', desc); put('meta[property="og:title"]', document.title); put('meta[property="og:description"]', desc);
}
(function render() {
  const page = PAGES[pageFile];
  document.body.dataset.page = pageFile.replace('.html', '');
  if (activeProject) {
    const p = activeProject; setMeta(p.name, p.line);
    document.body.classList.add('has-ground', 'on-' + p.dye);
    main.innerHTML = pageHead(p.name, p.line, p.dye, p.id, ['projects.html', 'All projects'], (PHOTOS[p.id] || [])[0]) + `<div class="page-content">${studio(p)}</div>`;
    return;
  }
  if (!page) { main.innerHTML = home(); return; }
  const p = page.project ? byId(page.project) : null, dye = p ? p.dye : page.dye;
  document.body.classList.add('has-ground', 'on-' + dye);
  if (p) {
    const back = p.group === 'Research' ? ['research.html', 'Research'] : ['projects.html', 'All projects'];
    main.innerHTML = pageHead(page.title, page.lead, dye, p.id, back, (PHOTOS[p.id] || [])[0]) + `<div class="wrap">${facts(p)}${links(p.id)}</div><div class="wrap page-content case">${page.body()}</div><div class="wrap">${docList(p.id)}${moreProjects(p)}</div>`;
  } else main.innerHTML = pageHead(page.title, page.lead, dye, page.motif) + `<div class="page-content">${page.body()}</div>`;
})();

/* --------------------------------------------------------------------------
   Behaviour
   -------------------------------------------------------------------------- */
(function behave() {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const parent = { 'regime.html': 'research.html', 'portfolio-lab.html': 'research.html', 'harvest.html': 'projects.html', 'tie-myself.html': 'projects.html', 'unimatch.html': 'projects.html', 'ideas.html': 'projects.html' }[pageFile];
  $$('.nav a').forEach(a => { const h = a.getAttribute('href'); if (h === pageFile || h === parent) a.setAttribute('aria-current', h === pageFile && !activeProject ? 'page' : 'true'); });
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
  if (CONTACT_EMAIL) $('.footer-links').insertAdjacentHTML('beforeend', `<a href="mailto:${CONTACT_EMAIL}">Email</a>`);

  const button = $('.menu-button'), menu = $('.nav');
  const toggle = o => { menu.classList.toggle('open', o); button.setAttribute('aria-expanded', o); button.textContent = o ? 'Close' : 'Menu'; };
  button.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); button.focus(); } });

  // the runner: slide over a motif, and the panel below shows its photos and artwork
  const stage = $('#stage');
  if (stage) {
    const field = $('.carpet-field'), knots = $$('.knot[data-id]'), slot = $('.stage-slot');
    let now = '', before = '', touch = false, wait = 0, aim = null;
    const calm = matchMedia('(prefers-reduced-motion: reduce)'), frame = document.createElement('span'); frame.className = 'knot-frame'; frame.setAttribute('aria-hidden', 'true'); field.append(frame);
    const knotOf = id => knots.find(k => k.dataset.id === id);
    // when the panel would be below the edge of the screen, it opens above the carpet instead
    const above = () => !touch && innerWidth > 900 && innerHeight - slot.getBoundingClientRect().top < 230 && field.getBoundingClientRect().top > 330;

    // one white frame glides from motif to motif
    const glide = k => {
      const first = !frame.classList.contains('on'); if (first) frame.style.transition = 'none';
      frame.style.width = k.offsetWidth + 'px'; frame.style.height = k.offsetHeight + 'px';
      frame.style.transform = `translate3d(${k.offsetLeft}px,${k.offsetTop}px,0)`;
      if (first) { frame.offsetWidth; frame.style.transition = ''; frame.classList.add('on'); }
    };
    // a new sheet fades in over the last one, its pictures drifting the way the pointer moved
    const swap = id => {
      const p = byId(id), from = knotOf(now), to = knotOf(id);
      const dir = !from || from.offsetLeft === to.offsetLeft ? 0 : Math.sign(to.offsetLeft - from.offsetLeft);
      now = id;
      const layer = document.createElement('div'); layer.className = 'stage-layer enter on-' + p.dye; layer.style.setProperty('--dir', dir); layer.innerHTML = stageFor(p);
      $$('.stage-layer', stage).forEach(n => { n.setAttribute('aria-hidden', 'true'); n.querySelectorAll('a').forEach(l => { l.tabIndex = -1; }); });
      stage.append(layer);
      // the sheets underneath go only once this one covers them completely
      const clear = () => { while (layer.parentNode && stage.firstElementChild !== layer) stage.firstElementChild.remove(); };
      if (calm.matches) clear(); else layer.addEventListener('animationend', e => { if (e.target === layer) clear(); });
    };
    const show = (id, soon) => {
      const k = knotOf(id); if (!k) return; glide(k); aim = id; clearTimeout(wait);
      stage.classList.toggle('float', above());
      if (id === now) return;
      // while the pointer is only passing over, the frame moves and the pictures wait for it to slow down
      if (soon) wait = setTimeout(() => swap(aim), 70); else swap(id);
    };
    knots.forEach(k => {
      k.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(k.dataset.id, true); });
      k.addEventListener('focus', () => { if (!touch && k.dataset.id !== aim) show(k.dataset.id); });
      k.addEventListener('blur', () => stage.classList.remove('float'));
      // on a touch screen the first tap shows the project, the second opens it
      k.addEventListener('click', e => { if (touch && before !== k.dataset.id) e.preventDefault(); });
    });
    field.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; if (!touch) return; before = now; const k = e.target.closest('.knot[data-id]'); if (k) show(k.dataset.id); });
    field.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') return; const n = document.elementFromPoint(e.clientX, e.clientY), k = n && n.closest('.knot[data-id]'); if (k && k.dataset.id !== aim) show(k.dataset.id, true); });
    $('.carpet').addEventListener('pointerleave', () => stage.classList.remove('float'));
    document.addEventListener('keydown', () => { touch = false; });
    window.addEventListener('resize', () => { const k = aim && knotOf(aim); if (k) glide(k); });
    // fetch and decode the pictures early, and hold on to them, so none of them pops in late
    const kept = [];
    const warm = () => PROJECTS.forEach(p => { const d = document.createElement('template'); d.innerHTML = stageTiles(p).join(''); d.content.querySelectorAll('img').forEach(i => { const m = new Image(); m.src = i.getAttribute('src'); if (m.decode) m.decode().catch(() => {}); kept.push(m); }); });
    window.addEventListener('load', () => ('requestIdleCallback' in window ? requestIdleCallback(warm, { timeout: 2000 }) : setTimeout(warm, 800)));
  }
  // hindsight chart
  $$('.premium .switch button').forEach(b => b.addEventListener('click', () => {
    $$('.premium .switch button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    $('#premium-chart').innerHTML = premiumChart(b.dataset.level);
  }));
  // project panels
  $$('.studio-switch button').forEach(b => b.addEventListener('click', () => {
    $$('.studio-switch button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    $$('.studio-frame').forEach(f => { f.hidden = f.dataset.panel !== b.dataset.frame; });
  }));
  // the 1918 debate
  const reply = $('#debate-reply');
  if (reply) {
    const R = { army: '“Who will supply your army, if no foreign government recognizes that you exist?”', recognition: '“And what will recognition protect, if you have no army when someone crosses the border?”' };
    $$('.debate button').forEach(b => b.addEventListener('click', () => {
      $$('.debate button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
      reply.textContent = R[b.dataset.side]; reply.classList.add('spoken');
    }));
  }
  const pr = $('#print'); if (pr) pr.addEventListener('click', () => print());
  // contents list on long case studies is added after the charts, see visuals-pages.js
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => t.scrollIntoView()); }
})();
