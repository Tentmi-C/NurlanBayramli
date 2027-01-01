/* ==========================================================================
   Ask me: answers questions from what is written on this site.
   There is no outside service. It reads PROJECTS, JOBS and the pages in
   site.js, so when that text changes, the answers change with it.
   Add facts the pages do not hold in one place to MORE and TOPICS below.
   ========================================================================== */
(function () {
  /* ---------- extra detail for projects (all of it is stated on their pages) ---------- */
  const MORE = {
    regime: {
      about: 'Banks use Value-at-Risk to estimate how bad a bad day could be. We gave the same model two kinds of memory, one that knows only the past and one that has already seen the future, and measured how much better the second one looks.',
      result: 'Hindsight cut the measured forecast error by about 15% at the 95% level and by 20 to 27% at the 99% level. Most of that came from knowing which market regime was active, which nobody knows on the day.',
      how: 'We compared an honest Hidden Markov Model that uses only the past with versions that see later data, on the S&P 500, FTSE 100, Nikkei 225 and DAX, from 2005 to 2025. Historical simulation and GARCH-t are the benchmarks.',
      limits: 'Our honest regime model did not beat GARCH-t, a standard benchmark. So the result is a warning about method, not a better forecasting model.',
      why: 'A backtest can promise far more than a model will deliver if later data slips into it. I wanted to know how much of the skill is real.',
      when: 'The forecasts cover 2005 to 2025. The site gives no start date for the project itself, but the manuscript is submitted for review.'
    },
    'portfolio-lab': {
      about: 'Stocks from ten sectors can still sink together. PortfolioLab AI looks beneath sector labels and maps 503 companies to the economic forces they share, such as interest rates, oil prices, Chinese demand and AI investment.',
      result: 'In 2,000 random ten-stock portfolios, the number of sectors told us almost nothing about the number of forces: the correlation was -0.03. Our scores explained 15.5% of differences in stock returns, against 13.2% for sector labels.',
      how: 'AI drafts an exposure score from each company’s annual report. We then compare the scores with market signals, simulated portfolios, and events such as earnings.',
      limits: 'The scores beat sector labels on 55% of days, short of the 60% we had set in advance. It is a research tool, not an investment strategy, and it does not promise returns.',
      why: 'Owning many sectors feels safe, but the companies can still depend on the same few forces.',
      when: 'The analysis uses prices up to 26 October 2026, and validation is still going on.'
    },
    harvest: {
      about: 'The highest price is not always the best offer. Transport, late payment and spoilage can eat the difference. We made Azerbaijani-language tools that help small farmers compare buyers by what they will really receive.',
      result: 'We began with five farming households and grew to about 30 farmers. At the Agrarian Innovation Center’s Qusar bootcamp in August 2026 we won first place, and each of us received an AZN 5,000 prize.',
      how: 'The toolkit has a farm ledger, an Excel cost calculator, a seasonal cash-flow template, a buyer comparison, worked examples, and a report on results and limits. After the workshops we stayed in touch every month for six months.',
      why: 'Transport, packaging, delayed payment, market fees and rejected produce all change what a farmer takes home, and the advertised price hides them.'
    },
    'tie-myself': {
      about: 'Tying a silk kəlağayı, Azerbaijan’s traditional headscarf, takes two steady hands. During cancer treatment that can be hard. We are developing a discreet fastening that lets women put it on by themselves.',
      result: 'We have a physical prototype and specialist feedback, and the Baku City Main Department of Culture wrote a letter supporting its further development.',
      how: 'It uses a smooth fastening that leaves the silk whole. The specialists’ advice was firm: do not cut the silk, and do not spoil its drape.',
      limits: 'It is not a medical device and makes no clinical claims. Tests of comfort, stability, washing and appearance are still ahead.',
      why: 'Fatigue, limited movement or sensitive skin can take away something a woman used to do for herself.'
    },
    unimatch: {
      about: 'Two reviewers can read the same university application differently. UniMatch organizes essays, grades and activities into one record, and leaves the decision to people.',
      result: 'Two universities used it in their 2026 international admissions. Baku Engineering University evaluated about 623 applicants with it and admitted 207 students from 38 countries. Nakhchivan State University used it for more than 150 applications and admitted 100 students. The public version is a working demo.',
      how: 'It uses AI to organize an application’s essays, grades, activities and documents into one consistent record that a reviewer can check.',
      limits: 'It is still in development. AI should assist admissions reviewers, not replace their judgment.',
      why: 'I want application review to be more structured, more transparent and more efficient.'
    },
    'purchase-schedules': {
      result: 'I taught 350 beginners with it, and correct answers to unfamiliar investment scenarios rose from 84 to 266.',
      limits: 'My first idea was wrong. I expected that batching purchases would improve returns, and it did not do so consistently, so I redesigned the tool.',
      how: 'It uses ABB brokerage fees and historical prices to show fees against market-entry timing.'
    },
    mathroutes: { how: 'Children arrange colored shapes, invent rules, and challenge each other to predict the next piece. The sessions are built around movement, and trained teen mentors run them.', result: 'I trained 20 teen mentors, and presented the program on Mədəniyyət TV.' },
    aramizda: { result: 'It is live, and it won Azerbaijan Youth Foundation support. We presented it to the State Committee for Family, Women and Children Affairs.', why: 'The questions behind it come from my years of volunteering at a shelter.' },
    rehabilitation: { result: 'The framework grew from ten criteria to thirteen. I proposed tracking sustained employment, household income and reliance on social assistance.', when: 'I worked on it from 2024 to 2025.' },
    library: { result: 'We digitized 500 newspaper issues, with selected journals and brochures. They are open to readers through the National Library’s online archive.', why: 'A whole page keeps what a transcript loses, such as an advertisement printed beside political news.' },
    spark: { result: 'We finished the proposal before the deadline. The site does not list a placing.' },
    'early-finance': { when: 'I was in grade nine.', result: 'It was the first time I connected a financial disclosure with a real decision someone had to make.' },
    'twelfth-player': { result: 'There are no results yet. We are still designing the scenarios and the statistics, before we recruit anyone.', how: 'Participants would judge controlled football scenarios in which only crowd pressure, team loyalty or match context changes.' },
    'history-club': { when: 'I founded it in grade 10, and we meet every week.', how: 'I plan the meetings and choose readings. Members take turns to research, present and moderate, so nobody only listens.' }
  };

  /* strong names for each project, then looser subject words */
  const NAMES = {
    regime: ['look ahead', 'lookahead', 'look ahead bias', 'hindsight', 'value at risk', 'var', 'risk', 'risk study', 'risk forecast', 'risk model', 'hidden markov', 'hmm', 'garch', 'regime', 'regime detection', 'backtest', 'manuscript', 'paper', 'which markets', 'markets did you'],
    'portfolio-lab': ['portfoliolab', 'portfolio lab', 'portfoliolab ai', 'diversification', 'sector labels', 'stock portfolio', 'economic forces'],
    harvest: ['harvest', 'harvest to profit', 'from harvest to profit', 'farmer', 'farm', 'farming', 'agriculture', 'agricultural', 'buyer', 'crop'],
    'tie-myself': ['i tie myself', 'tie myself', 'kelagayi', 'kelaghayi', 'kalaghayi', 'scarf', 'headscarf', 'silk', 'cancer'],
    unimatch: ['unimatch', 'uni match', 'admissions tool', 'application review', 'admissions'],
    library: ['newspaper', 'national library', 'newspaper archive', 'digitize', 'digitized', 'digitization'],
    mathroutes: ['mathroutes', 'math routes', 'adhd', 'maths', 'math program', 'mentor'],
    juhuri: ['juhuri', 'juhuri ai', 'mountain jews', 'cuhuri'],
    aramizda: ['aramizda', 'between us', 'relationship', 'relationship support'],
    rehabilitation: ['rehabilitation', 'rehab', 'eu supported'],
    'purchase-schedules': ['feelens', 'fee lens', 'investment simulator', 'brokerage', 'fees', 'simulator', 'beginners'],
    'twelfth-player': ['twelfth player', '12th player', 'referee', 'football', 'soccer', 'crowd'],
    sat: ['sat grammar', 'teaching sat', 'sat workshop', 'grammar', 'punctuation'],
    'history-club': ['history club', 'club', 'seminar', 'debate'],
    spark: ['spark', 'sabah', 'startup competition'],
    'early-finance': ['public offering', 'share offering', 'dividend', 'ipo'],
    maaseh: ['maaseh', 'ma aseh', 'magazine', 'price of silence'],
    'regional-archive': ['heritage archive', 'digital heritage', 'digital heritage archive', 'regional archive'],
    'historical-fitness': ['historical fitness', 'fitness experience', 'historical map']
  };

  /* ways to group projects, for "which projects…" */
  const KINDS = [
    [/financ|econom|invest|market|stock|money|bank/, 'about finance and economics', ['regime', 'portfolio-lab', 'purchase-schedules', 'early-finance', 'harvest']],
    [/\bai\b|artificial|machine learn/, 'where AI plays a part', ['unimatch', 'portfolio-lab', 'spark']],
    [/software|technolog|code|coding|program(m|s\b)|website|app\b|apps\b/, 'built as software or websites', ['unimatch', 'portfolio-lab', 'juhuri', 'aramizda', 'purchase-schedules', 'regime']],
    [/histor|cultur|heritage|languag|tradition|azerbaijani/, 'about history, culture and language', ['library', 'juhuri', 'tie-myself', 'history-club', 'regional-archive', 'historical-fitness', 'maaseh']],
    [/health|cancer|medic|social|communit|help(s|ing)? people|impact|charit|women|volunteer/, 'made to help particular groups of people', ['harvest', 'tie-myself', 'aramizda', 'mathroutes', 'rehabilitation']],
    [/teach|educat|student|school|child|kid|learn/, 'about teaching and learning', ['mathroutes', 'purchase-schedules', 'sat', 'history-club', 'unimatch', 'spark']],
    [/sport|football|fitness|psycholog|behav/, 'about sport and behavior', ['twelfth-player', 'historical-fitness']],
    [/research|stud(y|ies)|academic|scien/, 'that are research', ['regime', 'portfolio-lab', 'rehabilitation', 'twelfth-player', 'early-finance']],
    [/try|live|use|open|online|demo/, 'you can open right now', ['unimatch', 'portfolio-lab', 'aramizda', 'juhuri']],
    [/concept|idea|unfinish|early/, 'that are still concepts', ['regional-archive', 'historical-fitness', 'maaseh']],
    [/found|start|lead|led\b/, 'I founded or led', ['unimatch', 'mathroutes', 'history-club', 'aramizda', 'twelfth-player', 'spark']]
  ];

  const PEOPLE = {
    farid: ['Farid Azizov', 'Farid Azizov and I made From Harvest to Profit together. Farid led the ledger, calculator and cash-flow template, including how to count household withdrawals and unpaid family labor.', ['harvest']],
    azizov: 'farid',
    jamal: ['Jamal Naghizade', 'Jamal Naghizade and I built Aramızda together, and we also spoke at the European Young Bar Association’s conference in October 2026.', ['aramizda']],
    naghizade: 'jamal',
    hasan: ['Hasan Ismayilov', 'Hasan Ismayilov and I digitized the newspapers for the National Library archive together.', ['library']],
    murad: ['Murad Ismayilov', 'Murad Ismayilov is a co-author of our paper on look-ahead bias.', ['regime']],
    rauf: ['Rauf Novruzlu', 'Rauf Novruzlu is a co-author of our paper on look-ahead bias.', ['regime']], novruzlu: 'rauf',
    aydan: ['Aydan Nuriyeva', 'Aydan Nuriyeva is a co-author of our paper on look-ahead bias.', ['regime']], nuriyeva: 'aydan',
    narmin: ['Narmin Alizada', 'Narmin Alizada is a co-author of our paper on look-ahead bias.', ['regime']], alizada: 'narmin',
    ismayilov: 'hasan',
    ilyas: ['Ilyas', 'Ilyas Taghiyev worked with me on MathRoutes, and Ilyas is the technical lead of The Twelfth Player.', ['mathroutes', 'twelfth-player']],
    taghiyev: 'ilyas',
    leyli: ['Leyli', 'Leyli is the sports research lead of The Twelfth Player.', ['twelfth-player']],
    pasayev: ['Dr. Fikrət Paşayev', 'Dr. Paşayev taught the Art of Diplomacy and International Relations course I completed at the Nine Senses Academy.', []],
    pashayev: 'pasayev', fikret: 'pasayev', fikrat: 'pasayev'
  };

  /* ---------- everything that is not a project ---------- */
  const job = n => JOBS.find(j => j.name.startsWith(n)), plain = s => s.replace(/<[^>]+>/g, '');
  const jobText = j => `${j.name}, ${j.when}. ${j.title}. ${plain(j.text)}`;
  const TOPICS = [
    { id: 'me', names: ['who are you', 'who is nurlan', 'who is he', 'about you', 'about nurlan', 'yourself', 'introduce', 'biography', 'bio', 'background', 'your story', 'nurlan bayramli'], say: () => ['I’m Nurlan Bayramli, a Grade 11 student at Landau School in Baku. I’m interested in how people decide before they know what comes next.', 'I test risk models that secretly see the future, help farmers compare buyers, and build tools and archives with other students.'], link: ['More about me', 'about.html'], next: ['What are you working on now?', 'Which project should I look at first?', 'Where have you interned?'] },
    { id: 'now', names: ['working on now', 'right now', 'currently', 'these days', 'at the moment', 'latest', 'working on', 'up to now', 'next step'], say: () => ['Three things. The look-ahead study is submitted for review. In PortfolioLab AI, we will compare our scores with human scoring next. And for The Twelfth Player, we are designing the scenarios and statistics before we recruit anyone.'], ids: ['regime', 'portfolio-lab', 'twelfth-player'], link: ['What I’m working on now', 'index.html#now'] },
    { id: 'school', names: ['school', 'grade', 'education', 'study at', 'landau', 'lyceum', 'where do you study', 'graduate', 'graduating', 'mingachevir'], say: () => ['I’m in Grade 11 at Landau School in Baku, graduating in 2027. My GPA is 5/5, and the school expects me to graduate with honours. Before that I studied at Tofiq Ismayilov School-Lyceum No. 6 in Baku and, from 2019 to 2020, at School No. 10 in Mingachevir.'], link: ['My schools', 'about.html'] },
    { id: 'scores', names: ['sat score', 'sat', 'test score', 'score', 'superscore', 'your score'], say: () => ['My SAT superscore is 1480: 760 in Math and 720 in Reading and Writing.'], link: ['Read my CV', 'cv.html'] },
    { id: 'usa', names: ['america', 'american', 'united states', 'usa', 'us', 'penn state', 'abroad', 'exchange', 'pennsylvania'], say: () => ['As a child, I spent a year in the United States. I remember a classroom that made every student feel seen, a snowy day, and the people who welcomed me into their routines.', 'If I have the chance to study there, I want to bring a perspective shaped by the places and people I come from.'], link: ['See the photos', 'about.html#american-year'] },
    { id: 'future', names: ['future', 'university', 'college', 'goal', 'dream', 'ambition', 'after school', 'career', 'want to study', 'major', 'plan'], say: () => ['The site doesn’t name a university or a career. What it does say is that I’d like the chance to study in the United States, and that my interests sit where economics, history and philosophy meet.'], link: ['More about me', 'about.html'] },
    { id: 'gpa', names: ['gpa', 'grades', 'my grades', 'your grades', 'honours', 'graduate with honours', 'academic standing'], say: () => ['My GPA is 5/5, and Landau School expects me to graduate with honours in 2027.'], link: ['My schools', 'about.html'] },
    { id: 'paper', names: ['the paper', 'your paper', 'research paper', 'full paper', 'manuscript', 'co author', 'coauthor', 'co authors', 'coauthors'], say: () => ['The paper on look-ahead bias is on the study page, and you can read all 13 pages there. Its authors, in the order it lists them, are ' + DOCS.regime[2].replace('Nurlan Bayramli', 'me') + '.'], ids: ['regime'], link: ['The paper', 'regime.html#documents'], next: ['What did the risk study find?', 'What are its limits?'] },
    { id: 'letters', names: ['recommendation letter', 'letter of recommendation', 'letters of recommendation', 'recommendation', 'reference letter', 'supporting document', 'document', 'certificate'], say: () => ['My internships, several projects and events, my university award and the CESD competition have letters or certificates linked beside them, and the Documents page has all of them together. My general letters of recommendation, from my English and mathematics teachers and from Khatai Aliyev at Indiana University Bloomington, are on the About page.'], link: ['All documents', 'documents.html'] },
    { id: 'mobility', names: ['urban mobility', 'traffic', 'congestion', 'air quality', 'emissions', 'smart city'], say: () => ['I studied traffic congestion in Baku and what it does to air quality, emissions and travel time, and looked at how smart-city technologies and green investment could help. Azerbaijan Technical University recognized the research in December 2026.'], link: ['Traffic and air in Baku', 'research.html#urban-mobility'] },
    { id: 'autism', names: ['autism', 'autistic', 'autism at work', 'autism at work day', 'kashalata'], say: () => ['Autism at Work Day is a proposal I made with Ilyas Taghiyev. Autistic job seekers and companies in Baku would meet at Kashalata Café, and candidates would try short, real tasks. Birge ve Saglam Public Union wrote a letter supporting it.'], link: ['Autism at Work Day', 'ideas.html#autism-at-work'] },
    { id: 'languages', names: ['language do you speak', 'languages do you speak', 'speak', 'languages', 'russian', 'english'], say: () => ['I speak Azerbaijani, English and Russian.'], link: ['Read my CV', 'cv.html'] },
    { id: 'skills', names: ['skill', 'python', 'javascript', 'react', 'programming language', 'coding', 'can you code', 'technical', 'tech stack'], say: () => ['I work in Python, JavaScript and React, with AI and API integration, financial data analysis and quantitative research.'], link: ['Read my CV', 'cv.html'], next: ['Which projects use AI?', 'Where can I see your code?'] },
    { id: 'code', names: ['your code', 'github', 'source code', 'repository', 'open source'], say: () => ['The code for the look-ahead study and for PortfolioLab AI is public.'], ids: ['regime', 'portfolio-lab'], ext: () => [['Look-ahead study code', LINKS.regime[0][1]], ['PortfolioLab AI code', LINKS['portfolio-lab'][2][1]]] },
    { id: 'music', names: ['music', 'listen', 'band', 'metal', 'sound design', 'song'], say: () => ['I listen to alternative, nu metal and industrial music, especially when it borrows from regional sounds. I’m a beginner at sound design and production.'], link: ['Outside the projects', 'about.html#interests'] },
    { id: 'sport', names: ['sport', 'sports', 'play any sport', 'martial art', 'gym', 'workout', 'race', 'running', 'endurance', 'do sport', 'play sport', 'exercise'], say: () => ['Fitness, martial arts and endurance events. There’s a photo of me after a race in Baku on the About page.'], link: ['Outside the projects', 'about.html#interests'] },
    { id: 'hobbies', names: ['hobby', 'hobbies', 'free time', 'spare time', 'for fun', 'interests', 'outside school', 'enjoy', 'like to do'], say: () => ['Music, mostly alternative, nu metal and industrial, with some beginner sound design. Then fitness, martial arts and endurance events.'], link: ['Outside the projects', 'about.html#interests'] },
    { id: 'volunteer', names: ['volunteer', 'volunteering', 'judo', 'regatta', 'shelter', 'charity', 'sabah city'], say: () => ['I volunteered at the Judo World Championships in Baku in October 2026 and the President Cup International Regatta that spring. I also spent a year volunteering with the SABAH.city innovation community. For several years I also volunteered at a shelter, which is where the questions behind Aramızda come from.'], ids: ['aramizda'], link: ['Events and volunteering', 'experience.html'] },
    { id: 'bse', names: ['stock exchange', 'baku stock exchange', 'bse'], say: () => [jobText(job('Baku'))], link: ['All internships', 'experience.html'] },
    { id: 'abb', names: ['abb', 'bank internship', 'at the bank', 'airport branch'], say: () => [jobText(job('ABB'))], ids: ['purchase-schedules'], link: ['All internships', 'experience.html'] },
    { id: 'mcd', names: ['mcdonald', 'mcdonalds', 'restaurant'], say: () => [jobText(job('McD'))], link: ['All internships', 'experience.html'] },
    { id: 'aztech', names: ['aztech', 'it support'], say: () => [jobText(job('Aztech'))], link: ['All internships', 'experience.html'] },
    { id: 'jobs', names: ['internship', 'intern', 'interned', 'work experience', 'experience', 'job', 'where have you worked', 'worked at'], say: () => ['I did four internships in one year: ' + JOBS.slice().reverse().map(j => `${j.name} (${j.when})`).join('; ') + '.'], link: ['Experience', 'experience.html'], next: ['What did you do at the Baku Stock Exchange?', 'And at ABB?', 'What have you won?'] },
    { id: 'awards', names: ['award', 'prize', 'you win', 'you won', 'he won', 'nurlan won', 'he win', 'nurlan win', 'have won', 'recognition', 'achievement', 'grant', 'competition', 'proud', 'accomplishment', 'honor'], say: () => ['Azerbaijan Technical University’s award for distinction in volunteer service and independent research, in December 2026. First place at the Agrarian Innovation Center’s Qusar bootcamp in August 2026, with an AZN 5,000 prize for each of us. A Youth Foundation grant for Aramızda. And a top 10 place in the non-English section of the 2025 CESD Economics Competition.'], ids: ['harvest', 'aramizda'], link: ['Recognition', 'experience.html#recognition'] },
    { id: 'tv', names: ['tv', 'television', 'medeniyyet', 'interview', 'media', 'video'], say: () => ['I presented PortfolioLab AI and MathRoutes on Mədəniyyət TV in 2026.'], ids: ['portfolio-lab', 'mathroutes'], ext: () => [['Watch the PortfolioLab presentation', LINKS['portfolio-lab'][1][1]]] },
    { id: 'diplomacy', names: ['diplomacy', 'international relations', 'nine senses', 'course'], say: () => ['I completed Art of Diplomacy and International Relations at the Nine Senses Academy with Dr. Fikrət Paşayev, from September 2025 to January 2026.'], link: ['Courses and bootcamps', 'experience.html#diplomacy'] },
    { id: 'eyba', names: ['bar association', 'eyba', 'digital safety', 'speech', 'public speaking', 'conference', 'talk about', 'speaker', 'online fraud', 'password'], say: () => ['In October 2026, Jamal Naghizade and I spoke at the European Young Bar Association’s autumn conference in Baku. Our talk, “Digital Safety Begins in Childhood”, covered passwords, suspicious links, online fraud and privacy. We were selected through a process that involved 28 schools.'], link: ['Read about the talk', 'leadership.html#digital-safety'] },
    { id: 'wuf', names: ['world urban forum', 'urban forum', 'wuf', 'un habitat'], say: () => ['I took part in the thirteenth World Urban Forum in Baku, from 17 to 22 May 2026.'], link: ['Events', 'experience.html'] },
    { id: 'leadership', names: ['leadership', 'leader', 'lead people', 'manage a team', 'president', 'student council'], say: () => ['I founded and run the Landau School History Club, trained 20 teen mentors for MathRoutes, and took over the Spark team less than two weeks before its deadline. I have also helped with student-president campaigns through communication and public speaking.'], ids: ['history-club', 'mathroutes', 'spark'], link: ['Leadership', 'leadership.html'] },
    { id: 'thinking', names: ['economics', 'philosophy', 'history and economics', 'why economics', 'why history', 'worldview', 'values', 'care about', 'believe', 'history'], say: () => ['Economics helps me trace incentives and trade-offs. History shows how societies carry the past into the present. Philosophy asks what counts as progress, and who it should benefit.', 'I like the places where the three meet, such as a new republic in 1918 choosing between an army and recognition.'], ids: ['history-club', 'harvest', 'regime'], link: ['More about me', 'about.html'] },
    { id: '1918', names: ['1918', 'republic', 'independence', 'army', 'delegation'], say: () => ['That is a question from my History Club. It is 1918, Azerbaijan has just declared independence, and you must choose what comes first: an army or recognition. I split the club into two delegations and gave them the same problem.'], ids: ['history-club'], link: ['Take a side', 'leadership.html'] },
    { id: 'start', names: ['get into finance', 'get into economics', 'interested in finance', 'interested in economics', 'interest in markets', 'get started', 'got started', 'how did it start', 'how did you start', 'first interest', 'get into research', 'interested in research'], say: () => ['In grade nine I read the documents for a share offering, learned how dividends work, and saw that a market is also a history of people deciding with incomplete information. The research grew from there.'], ids: ['early-finance', 'regime'], link: ['How I got here', 'about.html'] },
    { id: 'different', names: ['makes you different', 'make you different', 'makes you special', 'makes you unique', 'stand out', 'accept you', 'choose you', 'pick you', 'strength', 'strengths', 'why you'], say: () => ['I’d rather point to the work than praise it. Our look-ahead paper reports that our own model lost to a standard benchmark. PortfolioLab says it missed the bar we set. And I rebuilt FeeLens when my first idea turned out wrong. I try to report what is there.'], ids: ['regime', 'portfolio-lab', 'purchase-schedules'], link: ['What I hold myself to', 'research.html'] },
    { id: 'hard', names: ['hardest', 'most difficult', 'challenge', 'challenging', 'under pressure', 'pressure', 'difficult'], say: () => ['The site doesn’t rank them, but Spark was the tightest. The original lead stepped away less than two weeks before the deadline. I took over a four-person team, divided the remaining work, and we finished the proposal.'], ids: ['spark'], link: ['Read about Spark', 'projects.html?project=spark'] },
    { id: 'honesty', names: ['mistake', 'failure', 'failed', 'wrong', 'learned', 'lesson', 'setback'], say: () => ['With FeeLens, I expected that batching purchases would improve returns. It did not do so consistently, so I redesigned the tool around what the data showed. PortfolioLab also missed the 60% bar we set in advance, reaching 55%, and we say so.'], ids: ['purchase-schedules', 'portfolio-lab'], link: ['What I hold myself to', 'research.html'] },
    { id: 'contact', names: ['contact', 'email', 'e mail', 'reach you', 'get in touch', 'message you', 'write to you', 'hire', 'instagram', 'linkedin', 'telegram', 'whatsapp', 'phone', 'phone number'], say: () => CONTACT_EMAIL ? ['The best way is email. I’m glad to hear from researchers, teachers and students.'] : ['I don’t publish an email address or phone number here. The Links page has the projects and code you can open.'], ext: () => CONTACT_EMAIL ? [[CONTACT_EMAIL, 'mailto:' + CONTACT_EMAIL]] : [], link: ['Links', 'contact.html'] },
    { id: 'cv', names: ['cv', 'resume', 'curriculum vitae', 'pdf'], say: () => ['My CV is on its own page, and prints on two pages.'], link: ['Read my CV', 'cv.html'] },
    { id: 'baku', names: ['baku', 'azerbaijan', 'where are you from', 'where do you live', 'from where', 'country'], say: () => ['I’m from Azerbaijan, and I live and study in Baku.'], link: ['More about me', 'about.html'] },
    { id: 'rug', names: ['carpet', 'rug', 'runner', 'motif', 'pattern', 'design of this site', 'this site', 'this website'], say: () => ['The carpet is a woven index. Each of the 19 projects has its own motif and dye, and the page for that project carries them. The one square that is not a project says 2026.'], link: ['See the runner', 'index.html'] }
  ];
  /* words from the research, in plain language */
  const WORDS = [
    [['garch', 'garch t'], 'GARCH is a standard model for how market swings cluster: calm days tend to follow calm days, and wild days follow wild ones. We used GARCH-t as a benchmark, and our honest regime model did not beat it.'],
    [['value at risk', 'var'], 'Value-at-Risk, or VaR, is an estimate of a loss that should be exceeded only rarely. At the 95% level, that means on about one day in twenty.'],
    [['look ahead', 'look ahead bias', 'hindsight'], 'Look-ahead bias is when a test of a model quietly uses information from the future. The model then looks better in the test than it could ever be on the day.'],
    [['hidden markov', 'hidden markov model', 'hmm', 'regime', 'market regime'], 'A Hidden Markov Model assumes the market moves between states you cannot see directly, such as calm and turbulent, and estimates which one it is in. Those states are called regimes.'],
    [['backtest'], 'A backtest runs a model on past data to see how it would have done. It only means something if the model never sees the days that come next.'],
    [['quantile loss'], 'Quantile loss scores a Value-at-Risk forecast. Lower is better: it penalizes a line that is broken too often, and also one that is too cautious.']
  ];
  const PRIVATE = [[/\b(ielts|toefl)\b/, 'I don’t list that here. The one test score on the site is my SAT superscore of 1480.', ['Read my CV', 'cv.html']],
    [/\b(how old|your age|birthday|born|address|parents?|mother|father|family|siblings?|brother|sister|religion|religious|are you (a )?(jew|jewish|muslim|christian|atheist|gay|straight|single|rich|poor)|ethnic\w*|nationality|sexuality|believe in god|girlfriend|boyfriend|salary|political|politics|vote)\b/, 'That’s not something I share on this site. I’m happy to answer about my work.', ['More about me', 'about.html']],
    [/\b(should i (buy|invest|sell)|stock tips?|which stocks?|investment advice|make me rich)\b/, 'I can’t give investment advice. What I can show you is how PortfolioLab AI looks for risks that stocks share.', ['PortfolioLab AI', 'portfolio-lab.html']]];

  /* ---------- reading a question ---------- */
  const fold = s => s.toLowerCase().replace(/ə/g, 'e').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]s\b/g, '').replace(/&/g, ' ').replace(/[^a-z0-9\u0400-\u04ff%.]+/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set('a an the of in on at to for from by with and or but if is are was were be been am do does did have has had i you he she it we they me my your his her its our their this that these those what which who whom how when where why can could would will shall should may might about tell say give know please there here as so very really just some any all more much many than then also into out up get got let us show like want nurlan bayramli one thing things something anything make makes made different most care good bad nice hard new try use used like love think feel because only lot'.split(' '));
  const stem = w => w.length < 5 ? w : w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, m => (w.length - m.length < 3 || /ss$/.test(w) ? m : '')).replace(/e$/, '');
  const words = s => fold(s).split(' ').filter(Boolean);
  const content = s => words(s).filter(w => !STOP.has(w) && !/^\d{1,2}$/.test(w)).map(stem);

  // a little Azerbaijani and Russian, so that a visitor is not turned away
  const OTHER = [[/\b(layihe\w*)|проект\S*/g, ' projects '], [/\b(tedqiqat\w*)|исследован\S*/g, ' research '], [/\b(kimsen|kimdir|kimsiniz)\b|кто (ты|он|вы|такой)\S*/g, ' who are you '], [/\b(mekteb\w*)|школ\S*/g, ' school '], [/\b(fermer\w*)|фермер\S*/g, ' farmer '], [/\b(elaqe\w*)|контакт\S*|связаться/g, ' contact '], [/\b(tecrube\w*|staj\w*)|стажиров\S*/g, ' internship '], [/\b(mukafat\w*)|наград\S*|приз\S*/g, ' award '], [/\b(musiqi\w*)|музык\S*/g, ' music '], [/\b(tarix\w*)|истори\S*/g, ' history '], [/\b(dil\w*)\b|язык\S*/g, ' languages speak '], [/\b(xobbi\w*|maraq\w*)|хобби/g, ' hobby '], [/\b(komek\w*)|помо\S*/g, ' help people ']];
  const FOREIGN = /[\u0400-\u04ff]|\b(ne|nece|hansi|kimdir|kimsen|haqqinda|sen|senin|layihe\w*|mekteb\w*|tedqiqat\w*|elaqe\w*|staj\w*|mukafat\w*|musiqi\w*|salam)\b/;

  const FACETS = [
    ['part', /\b(your|his|nurlan) (own )?(part|role|contribution|job|responsib\w*|involvement)|what (did|do|does) (you|he|nurlan)( personally| actually)? (do|contribute)|\brole\b|\bcontribut\w*|\bresponsib\w*/],
    ['who', /\bwho (else|did|do|does|helped|worked|works|made|built|is on|was on|were|are the)\b|with whom|\bwho with\b|\b(team|teammates?|partners?|collaborat\w*|alone|yourself|solo|together|co ?founders?|anyone else)\b/],
    ['when', /\b(when|how long|what year|which year|dates?|since)\b/],
    ['link', /\b(links?|try it|try|open it|open|demo|code|github|website|url|visit|watch|video|where can i|see it|download)\b/],
    ['limits', /\b(limits?|limitations?|weak\w*|fail\w*|wrong|caveats?|downsides?|drawbacks?|criticis\w*|problems? with|risks? of|safe|mistake\w*)\b/],
    ['result', /\b(results?|outcomes?|find|found|findings?|impact|achieve\w*|won|win|prize|success\w*|prove\w*|conclusions?|effect|numbers|reached)\b/],
    ['why', /\b(why|motivat\w*|inspir\w*|reason|matters?|point of|purpose)\b/],
    ['status', /\b(finish\w*|status|stage|ready|done|complete\w*|progress|publish\w*|live|over|current state|stand|stands)\b/],
    ['how', /\b(how (does|do|did|is|was|are)|works?|methods?|built|build|technolog\w*|data|explain|mechanism)\b/]
  ];
  const facetOf = q => { const f = FACETS.find(([, r]) => r.test(q)); return f ? f[0] : ''; };
  const REFERS = /\b(it|its|that|this|they|them|one|the project|the study|the tool|there|more|else|he|she)\b/;

  /* ---------- index of the pages ---------- */
  let passages = [], df = {}, vocab = new Set(), targets = new Set(), ready = false;
  function build() {
    if (ready) return; ready = true;
    const add = (text, url, title, id) => { text = text.replace(/\s+/g, ' ').trim(); if (text.length < 25) return; passages.push({ text, url, title, id, t: content(text), h: content(title + ' ' + (id ? NAMES[id].join(' ') : '')) }); };
    const split = s => s.match(/[^.?!]+(?:[.?!](?=\d)[^.?!]*)*[.?!]?[”"]?/g) || [s];
    Object.keys(PAGES).forEach(f => {
      if (f === 'cv.html' || f === 'projects.html' || f === 'contact.html') return;
      const box = new DOMParser().parseFromString(PAGES[f].body(), 'text/html'); let title = PAGES[f].title;
      box.querySelectorAll('h2,h3,p').forEach(n => {
        if (n.closest('.rows,.link-row,.doc,figure,button')) return;
        if (n.tagName !== 'P') { title = n.textContent; return; }
        const s = split(n.textContent); s.forEach((x, i) => add(x + (s[i + 1] && x.length < 70 ? s[i + 1] : ''), f, title, PAGES[f].project));
      });
    });
    PROJECTS.forEach(p => { const m = MORE[p.id] || {}; if (p.story) split(p.story).forEach(x => add(x, p.url, p.name, p.id)); Object.values(m).forEach(v => add(v, p.url, p.name, p.id)); });
    passages.forEach(p => new Set(p.t).forEach(w => { df[w] = (df[w] || 0) + 1; }));
    passages.forEach(p => words(p.text).forEach(w => vocab.add(w)));
    [...Object.values(NAMES).flat(), ...TOPICS.flatMap(t => t.names), ...Object.keys(PEOPLE)].forEach(n => words(n).forEach(w => { vocab.add(w); targets.add(w); }));
    STOP.forEach(w => vocab.add(w));
    'project projects result results role team when finished status working work works link demo built build research study favorite favourite best first compare comparison difference between versus hello thanks internship achievements limitation limitations hobbies ielts gpa email weather joke count list everything'.split(' ').forEach(w => { vocab.add(w); if (w.length > 5) targets.add(w); });
  }
  function near(a, b, max) {                                  // edit distance, swapped letters count once
    if (Math.abs(a.length - b.length) > max) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function spell(w) {
    if (w.length < 6 || /\d/.test(w) || vocab.has(w)) return w;
    const max = w.length > 7 ? 2 : 1; let best = w, s = max + 1;
    targets.forEach(v => { if (v.length < 4 || v[0] !== w[0] && w.length < 6) return; const n = near(w, v, max); if (n < s) { s = n; best = v; } });
    return best;
  }

  /* ---------- finding what the question is about ---------- */
  const has = (q, name) => (` ${q} `).includes(` ${name} `);
  const variants = name => { const n = fold(name); return [n, n + 's']; };
  const hit = (q, qs, names) => names.reduce((s, n) => { const v = fold(n), k = v.split(' ').length; return variants(n).some(x => has(q, x)) || has(qs, v.split(' ').map(stem).join(' ')) ? Math.max(s, k * 3 + v.length / 10) : s; }, 0);
  const NUMBER = /\d|\b(two|three|four|five|six|seven|eight|nine|ten|thirteen|twenty)\b/;
  function retrieve(q, only, must) {
    const t = [...new Set(content(q))].filter(w => !must || w !== 'project'); if (!t.length) return null;
    const N = passages.length, idf = w => Math.log(1 + N / ((df[w] || 0) + .5)), total = t.reduce((s, w) => s + idf(w), 0);
    let best = null;
    passages.forEach(p => {
      if (only && p.id !== only || must && !must.test(p.text)) return; let s = 0;
      t.forEach(w => { if (p.t.includes(w)) s += idf(w); else if (p.h.includes(w)) s += idf(w) * .6; });
      const body = t.some(w => p.t.includes(w)), sc = s / total;
      if (body && (!best || sc > best.sc + 1e-6 || Math.abs(sc - best.sc) < 1e-6 && p.t.length < best.p.t.length)) best = { p, sc, n: t.filter(w => p.t.includes(w)).length };
    });
    return best;
  }

  const low = s => /^(A|An|The|Around) /.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
  const dot = s => /[.?!”]$/.test(s) ? s : s + '.';
  const page = p => [p.url.startsWith('projects') ? `Open ${p.short}` : `Read about ${p.short}`, p.url];
  const outside = id => (LINKS[id] || []).filter(l => !/investor information|Landau School/.test(l[0]));
  const NEXT = { part: 'What was your part?', who: 'Who did you work with?', result: 'What came out of it?', status: 'Is it finished?', limits: 'What are its limits?', how: 'How does it work?', why: 'Why did you do it?', when: 'When was it?' };
  const nextFor = (id, used) => { const m = MORE[id] || {}, p = byId(id); return ['result', 'part', 'how', 'who', 'limits', 'status'].filter(f => f !== used && (f === 'who' ? p.withWho : f === 'part' || f === 'status' || m[f])).slice(0, 3).map(f => NEXT[f]); };

  function project(id, facet) {
    const p = byId(id), m = MORE[id] || {}, a = { ids: [id], links: [page(p)], topic: id, next: nextFor(id, facet) };
    const about = m.about || p.story || p.line;
    if (facet === 'who') a.person = { harvest: 'farid', aramizda: 'jamal', library: 'hasan' }[id];
    if (facet === 'who') a.say = [p.withWho ? `I worked with ${low(dot(p.withWho))}` : `The site doesn’t name anyone else on ${p.short}. My role was ${p.role[0].toLowerCase() + p.role.slice(1)}.`];
    else if (facet === 'part') a.say = [`${dot(p.role)} ${p.part}`];
    else if (facet === 'when') a.say = [m.when || (p.dates ? `From ${p.dates}.` : `The site doesn’t give dates for ${p.short}. Where it stands now: ${p.stage[0].toLowerCase() + p.stage.slice(1)}.`)];
    else if (facet === 'status') a.say = [`Where it stands: ${/^[A-Z][a-z]/.test(p.stage) ? p.stage[0].toLowerCase() + p.stage.slice(1) : p.stage}.` + (p.concept ? ' It is an idea, not a finished product.' : '')].concat(m.limits && id !== 'purchase-schedules' ? [m.limits] : []);
    else if (facet === 'link') { const o = outside(id); a.say = [o.length ? 'You can open it here.' : `${p.short} has no public link yet, but its page on this site tells the story.`]; a.ext = o; }
    else if (facet === 'result' && m.result) a.say = [m.result];
    else if (facet === 'limits') a.say = [m.limits || `The site doesn’t list limits for ${p.short}. Where it stands: ${p.stage[0].toLowerCase() + p.stage.slice(1)}.`];
    else if (facet === 'how') a.say = [m.how || about];
    else if (facet === 'why') a.say = [m.why || about];
    else a.say = [about, 'My part: ' + p.part[0].toLowerCase().replace('i', 'I') + p.part.slice(1)];
    return a;
  }
  const listOf = (say, ids) => ({ say: [say], ids, list: ids, topic: '', next: ids.slice(0, 2).map(i => `Tell me about ${byId(i).short}`) });

  const START = ['What are you working on now?', 'Which projects help people?', 'What did the risk study find?', 'Tell me about a mistake you made'];

  /* ---------- the answer ---------- */
  function answer(raw, ctx = '', person = '') {
    build();
    let q = fold(raw); const foreign = FOREIGN.test(q); OTHER.forEach(([r, w]) => { q = q.replace(r, w); });
    q = q.replace(/[\u0400-\u04ff]+/g, ' ').replace(/\bwhats\b/g, 'what is').replace(/\bwhos\b/g, 'who is').split(' ').filter(Boolean).map(spell).join(' ');
    const out = a => { if (foreign) a.say = a.say.concat('I can read a little Azerbaijani and Russian, but for now I answer in English.'); a.links = a.links || (a.link ? [a.link] : []); a.ids = a.ids || []; a.next = a.next && a.next.length ? a.next : START.filter(s => fold(s) !== fold(raw)).slice(0, 3); return a; };
    const qs = q.split(' ').map(stem).join(' ');

    if (!q || /^(hi|hey|hello|salam|good (morning|evening|afternoon))( there| nurlan)?$/.test(q)) return out({ say: ['Hello! Ask me about a project, my research, school, internships, or what I do outside of them.'] });
    if (/^(thanks?|thank you|thx|ok(ay)?|cool|great|nice|wow|bye|goodbye)\b.{0,14}$/.test(q)) return out({ say: ['You’re welcome. Ask another whenever you like.'], topic: ctx });
    if (/\b(are you (a |an )?(real|human|ai|bot|robot|chatbot|chatgpt|gpt|claude)|is this (really )?(ai|a bot|nurlan|you|chatgpt)|how do you (work|answer|know))\b/.test(q)) return out({ say: ['This is an automatic chat, not Nurlan typing, and not a general AI. It puts answers together from what Nurlan has written on this site. If something isn’t here, it says so.'] });
    const no = PRIVATE.find(([r]) => r.test(q)); if (no) return out({ say: [no[1]], link: no[2] });

    // a person
    let key = q.split(' ').find(w => PEOPLE[w]) || (person && /\b(he|him|his|she|her)\b/.test(q) ? person : ''); if (typeof PEOPLE[key] === 'string') key = PEOPLE[key];
    if (key) { const [, text, ids] = PEOPLE[key]; return out({ person: key, say: [text], ids, links: ids.length ? ids.map(i => page(byId(i))) : [['Courses and bootcamps', 'experience.html#diplomacy']], topic: ids[0] || '', next: ids.length ? nextFor(ids[0], 'who') : [] }); }

    // projects and topics named in the question
    const found = PROJECTS.map(p => ({ id: p.id, s: hit(q, qs, NAMES[p.id].concat(p.name, p.short)) })).filter(x => x.s).sort((a, b) => b.s - a.s);
    const topics = TOPICS.map(t => ({ t, s: hit(q, qs, t.names) })).filter(x => x.s).sort((a, b) => b.s - a.s);
    const facet = facetOf(q);

    if (found.length > 1 && /\b(compare|comparison|versus|vs|differen\w*|between|both|or)\b/.test(q)) {
      const [a, b] = found.map(x => byId(x.id)), t = p => (MORE[p.id] && MORE[p.id].about) || p.story || p.line;
      return out({ say: [`${a.short}: ${t(a)}`, `${b.short}: ${t(b)}`, `The first stands at “${a.stage.toLowerCase()}”, the second at “${b.stage.toLowerCase()}”.`], ids: [a.id, b.id], links: [page(a), page(b)], topic: a.id, next: [`What was your part in ${a.short}?`, `What was your part in ${b.short}?`] });
    }

    // questions about the whole set
    const plural = /\b(projects|works|things (you|he)( have| has)? (built|made|done)|ideas|concepts|which (ones?|project)|what (have|has) (you|he|nurlan) (built|made|created|done)|what (do|does) (you|he) (build|make))\b/.test(q);
    if (/\b(best|favou?rite|most (impressive|important|interesting)|strongest|look at first|start with|where (do|should) i (start|begin)|recommend|main project|proudest)\b/.test(q) && !found.length) return out({ say: ['Start with the look-ahead study. It is the one this site puts first, and it has charts you can change yourself. For something closer to daily life, read From Harvest to Profit.'], ids: ['regime', 'harvest'], links: [page(byId('regime')), page(byId('harvest'))], topic: 'regime', next: ['What did the risk study find?', 'Who helped you with Harvest?'] });
    if (/\bhow many projects\b/.test(q)) return out({ say: [`${PROJECTS.length}. ${PROJECTS.filter(p => p.concept).length} of them are concepts I am still working out. The rest have been built, taught, studied or are being tested.`], ids: PROJECTS.map(p => p.id), link: ['See all projects', 'projects.html'] });
    const solid = found.length && found[0].s >= 3 ? found[0] : null;
    if (plural || /\bhelp(s|ed|ing)? people\b/.test(q)) {
      const rest = q.replace(/\bprojects?\b/g, ' '), k = KINDS.find(([r]) => r.test(rest));
      if (k && !(solid && solid.s > 6)) return out(Object.assign(listOf(`These are the ones ${k[1]}.`, k[2]), { link: ['See all projects', 'projects.html'] }));
      if (!solid && !topics.some(x => x.t.id === 'now')) return out(Object.assign(listOf(`There are ${PROJECTS.length}. These five are the ones to know first.`, ['regime', 'harvest', 'portfolio-lab', 'tie-myself', 'unimatch']), { link: ['See all projects', 'projects.html'], next: ['Which projects are about history?', 'Which projects use AI?', 'Which can I try now?'] }));
    }

    const top = topics[0];
    const term = /\b(what (is|are|does)|define|meaning|mean|explain)\b/.test(q) && content(q.replace(/\b(mean|meaning|define|explain|bias|model)\b/g, ' ')).length < 4 && WORDS.map(w => ({ w, s: hit(q, qs, w[0]) })).filter(x => x.s).sort((a, b) => b.s - a.s)[0];
    if (term && !/\b(your|you|study|project)\b/.test(q)) return out({ say: [term.w[1]], ids: ['regime'], links: [page(byId('regime'))], topic: 'regime', next: ['What did the risk study find?', 'How does it work?', 'What are its limits?'] });
    // "how many…": look for a sentence with a number in it
    if (/\bhow (many|much)\b/.test(q)) {
      const scope = solid ? solid.id : ctx && byId(ctx) && !top ? ctx : '', n = retrieve(q, scope, NUMBER);
      if (n && n.sc > (scope ? .3 : .6)) return out(fromPage(n.p));
      if (scope && (MORE[scope] || {}).result) return out(project(scope, 'result'));
    }
    const useProject = solid && !(top && top.s > solid.s);
    const known = new Set((solid ? NAMES[solid.id].concat(byId(solid.id).name) : []).flatMap(n => content(n)));
    const extra = content(q).filter(w => !known.has(w));

    if (useProject) {
      if (facet && !(facet === 'how' && /\bhow (many|much)\b/.test(q))) return out(project(solid.id, facet));
      if (extra.length || /\b(how (many|much)|garch|percent)\b/.test(q)) { const r = retrieve(q, solid.id); if (r && r.sc > .62 && extra.some(w => r.p.t.includes(w))) return out(fromPage(r.p)); }
      return out(project(solid.id, ''));
    }
    // a follow-up: "who helped you with it?"
    if (ctx && byId(ctx) && !top && (facet || REFERS.test(q))) {
      const r = !facet && content(q).length ? retrieve(q, ctx) : null;
      return out(r && r.sc > .5 ? fromPage(r.p) : project(ctx, facet));
    }
    if (ctx && byId(ctx) && top && top.s < 5 && facet && REFERS.test(q)) return out(project(ctx, facet));
    if (top) { const t = top.t; return out({ say: t.say(), ids: t.ids, link: t.link, ext: t.ext && t.ext(), next: t.next, topic: t.ids && t.ids.length === 1 ? t.ids[0] : '' }); }

    if (ctx && byId(ctx)) { const r = retrieve(q, ctx); if (r && r.sc > .6) return out(fromPage(r.p)); }
    const r = retrieve(q); if (r && r.sc > .55 && (r.n > 1 && r.sc > .7 || r.sc > .95 && content(q).length === 1 && q.length > 5)) return out(fromPage(r.p));
    return out({ say: ['I haven’t written about that here, so I won’t guess. I can answer about my projects, research, school, internships and interests.'], miss: true, topic: ctx });

    function fromPage(p) { const pr = p.id && byId(p.id); return { say: [p.text], ids: pr ? [p.id] : [], links: [pr ? page(pr) : [`From “${p.title}”`, p.url]], topic: p.id || '', next: pr ? nextFor(p.id, '') : [] }; }
  }
  window.AskMe = { answer };

  /* ---------- the chat window ---------- */
  const pageId = activeProject ? activeProject.id : (PAGES[pageFile] && PAGES[pageFile].project) || '';
  const here = pageId ? byId(pageId) : null, KEY = 'nb-chat', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const icon = d => `<svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/></svg>`;
  // a speech bubble, a cross and an arrow, drawn on the same grid as the motifs
  const BUBBLE = 'M2 2h12v9H8v1H7v1H6v1H5v-3H2zM4 6v2h2V6zm3 0v2h2V6zm3 0v2h2V6z', CROSS = 'M3 3h2v1h1v1h1v1h2V5h1V4h1V3h2v2h-1v1h-1v1h-1v2h1v1h1v1h1v2h-2v-1h-1v-1H9v-1H7v1H6v1H5v1H3v-2h1v-1h1V9h1V7H5V6H4V5H3z', SEND = 'M8 2h2v1h1v1h1v1h1v1h1v2h1H14v2h-1v1h-1v1h-1v1h-1v1H8v-4H1V6h7z';

  const open = el('button', 'chat-open'); open.type = 'button'; open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chat');
  open.innerHTML = `${icon(BUBBLE)}<span>Ask me anything</span>`;
  const chat = el('section', 'chat'); chat.id = 'chat'; chat.hidden = true; chat.setAttribute('role', 'dialog'); chat.setAttribute('aria-labelledby', 'chat-title');
  chat.innerHTML = `<header class="chat-head">${Weave.svg('aramizda', 'indigo')}<div><h2 id="chat-title">Ask Nurlan</h2><p>Automatic answers from this site</p></div>
      <button type="button" class="chat-icon chat-close" aria-label="Close the chat">${icon(CROSS)}</button></header>
    <div class="chat-log" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></div>
    <form class="chat-form"><label class="sr" for="chat-q">Your message</label><input id="chat-q" type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="Type a message"><button type="submit" class="chat-icon" aria-label="Send">${icon(SEND)}</button></form>`;
  document.body.append(chat, open);
  const log = chat.querySelector('.chat-log'), form = chat.querySelector('form'), input = chat.querySelector('input');
  const field = document.querySelector('.carpet-field');

  let state = { open: false, turns: [], topic: '', person: '', page: '' }, busy = 0;
  try { state = Object.assign(state, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode: the chat still works on this page */ }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.assign({}, state, { turns: state.turns.slice(-24) }))); } catch (e) { /* as above */ } };

  const light = ids => {
    if (!field) return; field.classList.toggle('lit', ids.length > 0 && ids.length < PROJECTS.length);
    field.querySelectorAll('.knot').forEach(k => k.classList.toggle('on', ids.includes(k.dataset.id)));
  };
  if (field) field.addEventListener('pointerenter', () => light([]));
  const anchor = ([label, url]) => { const a = el('a', '', label); a.href = url; if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; } return a; };
  const down = n => { log.scrollTop = n ? Math.min(n.offsetTop - 14, log.scrollHeight) : log.scrollHeight; };

  function mine(q) { const n = el('p', 'msg me', q); log.append(n); return n; }
  function bubbles(a) {
    const g = el('div', 'msg-group');
    a.say.forEach(s => g.append(el('p', 'msg', s)));
    const cards = a.list || (a.ids.length < 4 ? a.ids : []);
    if (cards.length) {
      const ul = el('ul', 'chat-cards');
      cards.forEach(i => { const p = byId(i), li = el('li'), l = el('a'); l.href = p.url; l.innerHTML = thumb(p); const s = el('span'); s.append(el('strong', '', p.short), el('span', '', p.line)); l.append(s); li.append(l); ul.append(li); });
      g.append(ul);
    }
    const urls = cards.map(i => byId(i).url), links = (a.ext || []).concat(a.links || []).filter(l => l && !urls.includes(l[1]));
    if (links.length) { const p = el('p', 'chat-links'); links.forEach(l => p.append(anchor(l))); g.append(p); }
    log.append(g); return g;
  }
  function chips(list) {
    log.querySelectorAll('.chat-chips').forEach(n => n.remove());
    const n = el('div', 'chat-chips'); n.setAttribute('role', 'group'); n.setAttribute('aria-label', 'Suggested questions');
    list.forEach(s => { const b = el('button', '', s); b.type = 'button'; b.addEventListener('click', () => { ask(s); if (matchMedia('(hover: hover)').matches) input.focus(); }); n.append(b); });
    log.append(n);
  }
  const hello = () => ({ say: here ? [`Hi! You’re on the ${here.short} page. Ask me about it, or about anything else I’ve worked on.`] : ['Hi! Ask me about my projects, research, school or internships. What would you like to know?'], ids: [], links: [] });
  const starters = () => here ? nextFor(pageId, '') : START;

  function ask(text) {
    const q = text.trim(); if (!q) { input.focus(); return; }
    show(false); input.value = '';
    log.querySelectorAll('.chat-chips').forEach(n => n.remove());
    const said = mine(q), a = answer(q, state.topic, state.person);
    state.person = a.person || ''; if (!a.miss && a.topic !== undefined) state.topic = a.topic;
    state.turns.push({ q, a }); save();
    const wait = el('p', 'msg typing'); wait.innerHTML = '<span class="sr">Writing an answer</span><i></i><i></i><i></i>'; log.append(wait); down();
    const id = ++busy;
    setTimeout(() => { wait.remove(); const g = bubbles(a); if (id === busy) { chips(a.next); light(a.ids); } if (g.offsetHeight > log.clientHeight - 90) down(said); else down(); }, calm ? 0 : Math.min(420 + a.say.join('').length * 1.4, 900));
  }
  function fill() {                                              // carries the conversation from page to page
    if (log.childElementCount) return;
    if (!state.turns.length) { bubbles(hello()); chips(starters()); return; }
    state.turns.forEach(t => { mine(t.q); bubbles(t.a); });
    if (here && state.page !== pageId) chips(nextFor(pageId, '')); else chips(state.turns[state.turns.length - 1].a.next);
  }
  function show(focus = true) {
    if (here && state.page !== pageId) { state.topic = pageId; state.person = ''; }
    fill(); state.page = pageId;
    if (chat.hidden) { chat.hidden = false; open.setAttribute('aria-expanded', 'true'); document.body.classList.add('chatting'); down(); }
    state.open = true; save(); if (focus && matchMedia('(hover: hover)').matches) input.focus();
  }
  function hide() { chat.hidden = true; document.body.classList.remove('chatting'); open.setAttribute('aria-expanded', 'false'); state.open = false; save(); light([]); open.focus(); }
  open.addEventListener('click', () => chat.hidden ? show() : hide());
  chat.querySelector('.chat-close').addEventListener('click', hide);
  chat.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  form.addEventListener('submit', e => { e.preventDefault(); ask(input.value); });

  // under the carpet on the home page: a way in, with a few questions to start from
  const home = document.querySelector('.runner');
  if (home) {
    const box = el('div', 'invite'); box.append(el('p', '', 'Or just ask me:'));
    START.slice(0, 3).forEach(s => { const b = el('button', '', s); b.type = 'button'; b.addEventListener('click', () => ask(s)); box.append(b); });
    home.append(box);
  }
  if (state.open && matchMedia('(min-width: 900px)').matches) show(false);
})();
