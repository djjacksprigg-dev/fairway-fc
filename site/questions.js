// Fairway FC question bank.
// Edit this file to refresh the questions. Pushing it to main makes Cloudflare rebuild the site (free),
// so changes go live within a couple of minutes. A scheduled task refreshes it every morning.
//
// Fairway questions: answers are "Name|tier|aliases". Tier 1 = rarest (kicks furthest) ... 4 = most obvious.
//   Give every question a closed answer list: bound it by dates ("between 2000 and 2026") or by "has played for".
// Putting questions: d 1 = easy (short putt), 2 = medium, 3 = hard; one right answer "a" and three wrong "w".
const QUESTIONS_UPDATED='2027-01-02';
const WHATS_NEW=[
  'Leeds United’s New Year’s Day win over Everton and Middlesbrough’s 7–1 thrashing of Preston are in the putting questions',
  'A new career question on Dominic Calvert-Lewin',
  'New dugout questions on Bryan Robson and Jack Charlton'
];

// Question bank. Each answer is "Name|tier|aliases". Tier 1 = rarest (longest shot), 4 = most obvious (shortest).
// Every question is fixed to a date range so the answer list is closed.
const BANK=[
 {id:'wc-win',cat:'World Cup',q:'Name a country that won the men’s World Cup between 1930 and 2026.',
  a:['Brazil|4','Germany|4|west germany','Argentina|4','France|3','Italy|3','Spain|3','England|2','Uruguay|1']},
 {id:'wc-final',cat:'World Cup',q:'Name a country that reached a men’s World Cup final between 1930 and 2026.',
  a:['Brazil|4','Germany|4|west germany','Argentina|4','France|4','Italy|3','Netherlands|3|holland','Spain|3','England|3','Croatia|3','Uruguay|2','Hungary|1','Czechoslovakia|1','Sweden|1']},
 {id:'wc-host',cat:'World Cup',q:'Name a country that hosted or co-hosted a men’s World Cup between 1930 and 2026.',
  a:['Canada|2','Qatar|4','Russia|4','Brazil|3','Germany|3|west germany','South Africa|3','England|3','USA|3|united states,america,us','France|2','Italy|2','Spain|2','Mexico|2','Argentina|2','Japan|2','South Korea|2|korea,korea republic','Uruguay|1','Sweden|1','Switzerland|1','Chile|1']},
 {id:'wc-2022',cat:'Qatar 2022',q:'Name one of the 32 countries that played at the 2022 World Cup in Qatar.',
  a:['England|4','Argentina|4','France|4','Brazil|4','Germany|4','Spain|4','Portugal|4','Qatar|3','Netherlands|3|holland','Wales|3','USA|3|united states,america','Belgium|3','Croatia|3','Morocco|3','Mexico|3','Uruguay|3','Denmark|2','Japan|2','South Korea|2|korea','Senegal|2','Switzerland|2','Poland|2','Saudi Arabia|2','Australia|2','Cameroon|2','Ghana|2','Serbia|2','Canada|2','Ecuador|1','Iran|1','Tunisia|1','Costa Rica|1']},
 {id:'wc-boot',cat:'World Cup',p:1,q:'Name a player who was top or joint-top scorer at a men’s World Cup from 1986 to 2026.',
  a:['Kylian Mbappé|4','Harry Kane|4','Miroslav Klose|3','Thomas Müller|3','James Rodríguez|3|james','Gary Lineker|3','Ronaldo|2|r9,ronaldo nazario,brazilian ronaldo','David Villa|2','Davor Šuker|2','Wesley Sneijder|1','Diego Forlán|1','Salvatore Schillaci|1|toto schillaci','Hristo Stoichkov|1','Oleg Salenko|1']},
 {id:'wc-red',cat:'World Cup',p:1,q:'Name a player sent off in a men’s World Cup final (up to 2022).',
  a:['Zinedine Zidane|4|zizou','John Heitinga|2','Marcel Desailly|2','Pedro Monzón|1','Gustavo Dezotti|1']},
 {id:'euro-win',cat:'Euros',q:'Name a country that won the men’s European Championship between 1960 and 2024.',
  a:['Spain|4','Italy|3','Germany|3|west germany','France|3','Portugal|3','Greece|2','Denmark|2','Netherlands|2|holland','Czechoslovakia|1','Soviet Union|1|ussr']},
 {id:'euro-host',cat:'Euros',q:'Name a country that hosted or co-hosted a men’s Euros between 1960 and 2016.',
  a:['England|4','France|4','Portugal|3','Germany|3|west germany','Poland|3','Ukraine|3','Austria|2','Switzerland|2','Netherlands|2|holland','Belgium|2','Sweden|2','Italy|2','Spain|2','Yugoslavia|1']},
 {id:'euro24',cat:'Euro 2024',q:'Name a German city that hosted matches at Euro 2024.',
  a:['Berlin|4','Munich|4|munchen','Dortmund|3','Hamburg|3','Frankfurt|3','Cologne|2|koln','Stuttgart|2','Leipzig|2','Gelsenkirchen|1','Düsseldorf|1']},
 {id:'euro96',cat:'Euro 96',q:'Name an English stadium that hosted matches at Euro 96.',
  a:['Wembley|4|wembley stadium','Old Trafford|3','Anfield|3','Villa Park|2','Elland Road|2','St James’ Park|2|st james park,saint james park','Hillsborough|1','City Ground|1']},
 {id:'copa',cat:'Copa América',q:'Name a country that won the Copa América between 1916 and 2024.',
  a:['Argentina|4','Brazil|4','Uruguay|3','Chile|2','Colombia|2','Paraguay|1','Peru|1','Bolivia|1']},
 {id:'afcon',cat:'AFCON',q:'Name a country that won the Africa Cup of Nations, from 1957 to the 2025 edition (played in early 2026).',
  a:['Egypt|4','Cameroon|4','Nigeria|4','Ivory Coast|3|cote d ivoire,cote divoire','Ghana|3','Senegal|3','Algeria|2','Zambia|2','South Africa|2','Tunisia|2','Morocco|1','DR Congo|1|zaire,drc','Congo|1|republic of congo','Ethiopia|1','Sudan|1']},
 {id:'wwc',cat:'Women’s game',q:'Name a country that won the Women’s World Cup between 1991 and 2023.',
  a:['USA|4|united states,america','Spain|3','Germany|3','Japan|2','Norway|1']},
 {id:'weuro',cat:'Women’s game',q:'Name a country that won the Women’s Euros between 1984 and 2025.',
  a:['England|4|lionesses','Germany|3|west germany','Netherlands|2|holland','Norway|2','Sweden|1']},
 {id:'ballon',cat:'Ballon d’Or',p:1,q:'Name a player who won the Ballon d’Or between 2000 and 2026.',
  a:['Harry Kane|3','Ousmane Dembélé|2|dembele','Lionel Messi|4|leo messi','Cristiano Ronaldo|4|ronaldo,cr7,cristiano','Luka Modrić|3','Karim Benzema|3','Rodri|3|rodrigo hernandez','Ronaldinho|2','Kaká|2','Ronaldo Nazário|2|r9,brazilian ronaldo','Michael Owen|2','Fabio Cannavaro|1','Pavel Nedvěd|1','Andriy Shevchenko|1|andrei shevchenko','Luís Figo|1']},
 {id:'ucl',cat:'Champions League',q:'Name a club that won the Champions League final between 2000 and 2026.',
  a:['Real Madrid|4|madrid','Barcelona|4|barca','Bayern Munich|3|bayern,bayern munchen','Liverpool|3','Chelsea|3','Manchester City|3|man city','AC Milan|2|milan','Inter Milan|2|inter,internazionale','Manchester United|2|man utd,man united','Paris Saint-Germain|2|psg,paris','Porto|1']},
 {id:'pl-champ',cat:'Premier League',q:'Name a club that won the Premier League between 1992/93 and 2025/26.',
  a:['Manchester United|4|man utd,man united,united','Manchester City|4|man city,city','Chelsea|3','Arsenal|3','Liverpool|3','Leicester City|2','Blackburn Rovers|1']},
 {id:'pl-mgr',cat:'Premier League',p:1,q:'Name a manager who won the Premier League between 1992/93 and 2025/26.',
  a:['Mikel Arteta|3','Alex Ferguson|4|fergie,sir alex','Pep Guardiola|4|pep','Arsène Wenger|3','José Mourinho|3','Jürgen Klopp|3','Claudio Ranieri|3','Arne Slot|2','Carlo Ancelotti|2','Antonio Conte|2','Roberto Mancini|2','Manuel Pellegrini|1','Kenny Dalglish|1|king kenny']},
 {id:'pl-92',cat:'Premier League',q:'Name a club that played in the first Premier League season, 1992/93.',
  a:['Manchester United|4|man utd,man united','Arsenal|4','Liverpool|4','Chelsea|4','Tottenham Hotspur|4|spurs','Everton|3','Aston Villa|3|villa','Leeds United|3','Manchester City|3|man city','Blackburn Rovers|3','Southampton|2|saints','Norwich City|2','Nottingham Forest|2|forest,nottm forest','Crystal Palace|2|palace','Middlesbrough|2|boro','Sheffield Wednesday|2|sheff wed,wednesday','Sheffield United|2|sheff utd','Coventry City|1','Ipswich Town|1','Queens Park Rangers|1|qpr','Wimbledon|1','Oldham Athletic|1']},
 {id:'pl-2425',cat:'Premier League',q:'Name one of the 20 clubs in the 2024/25 Premier League.',
  a:['Arsenal|4','Liverpool|4','Manchester City|4|man city','Manchester United|4|man utd,man united','Chelsea|4','Tottenham Hotspur|4|spurs','Newcastle United|3|toon','Aston Villa|3|villa','West Ham United|3','Everton|3','Brighton & Hove Albion|2|brighton','Crystal Palace|2|palace','Nottingham Forest|2|forest','Fulham|2','Brentford|2','Bournemouth|2|afc bournemouth','Wolverhampton Wanderers|2|wolves','Leicester City|2','Ipswich Town|1','Southampton|1|saints']},
 {id:'pl-grounds',cat:'Grounds',q:'Name the home ground of a 2024/25 Premier League club.',
  a:['Old Trafford|4','Anfield|4','Emirates Stadium|4|emirates','Stamford Bridge|4','Etihad Stadium|3|etihad','Tottenham Hotspur Stadium|3','St James’ Park|3|st james park','Villa Park|3','Goodison Park|3|goodison','London Stadium|2','Selhurst Park|2','Molineux|2','Craven Cottage|2','City Ground|2','Amex Stadium|1|amex,falmer stadium','Gtech Community Stadium|1|gtech,brentford community stadium','Vitality Stadium|1|dean court','King Power Stadium|1|king power','Portman Road|1','St Mary’s Stadium|1|st marys']},
 {id:'london',cat:'Premier League',q:'Name a London club that played in the Premier League between 1992/93 and 2024/25.',
  a:['Arsenal|4','Chelsea|4','Tottenham Hotspur|4|spurs','West Ham United|3','Crystal Palace|3|palace','Fulham|3','Brentford|2','Queens Park Rangers|2|qpr','Charlton Athletic|2','Wimbledon|1']},
 {id:'northwest',cat:'Premier League',q:'Name a club from the North West of England that played in the Premier League between 1992/93 and 2024/25.',
  a:['Manchester United|4|man utd,man united','Liverpool|4','Manchester City|4|man city','Everton|4','Blackburn Rovers|3','Burnley|3','Bolton Wanderers|2','Wigan Athletic|2','Blackpool|2|pool,seasiders','Oldham Athletic|1']},
 {id:'city',cat:'Premier League',q:'Name a club with “City” in its name that played in the Premier League between 1992/93 and 2024/25.',
  a:['Manchester City|4|man city','Leicester City|4','Norwich City|3','Stoke City|3','Hull City|2','Swansea City|2','Cardiff City|2','Coventry City|2','Birmingham City|2','Bradford City|1']},
 {id:'bpl-1011',cat:'Seasiders',q:'Name a club, other than Blackpool, that played in the 2010/11 Premier League.',
  a:['Manchester United|4|man utd,man united','Chelsea|4','Arsenal|4','Liverpool|4','Manchester City|4|man city','Tottenham Hotspur|4|spurs','Everton|3','Aston Villa|3|villa','Newcastle United|3|toon','West Ham United|3','Fulham|2','Stoke City|2','Sunderland|2','Bolton Wanderers|2','Blackburn Rovers|2','West Bromwich Albion|2|west brom,wba','Wolverhampton Wanderers|2|wolves','Birmingham City|1','Wigan Athletic|1']},
 {id:'bpl-po',cat:'Seasiders',q:'Name a team Blackpool beat in a play-off final between 2001 and 2021.',
  a:['Cardiff City|3','Lincoln City|3','Exeter City|2','Yeovil Town|2','Leyton Orient|1|orient']},
 {id:'bpl-53',cat:'Seasiders',p:1,q:'Name a Blackpool player who started the 1953 FA Cup final, the “Matthews Final”.',
  a:['Stanley Matthews|4|stan matthews','Stan Mortensen|3|stanley mortensen','Harry Johnston|2','Bill Perry|2','Ernie Taylor|1','Jackie Mudie|1','George Farm|1','Eddie Shimwell|1','Tommy Garrett|1','Ewan Fenton|1','Cyril Robinson|1']},
 {id:'holloway',cat:'Seasiders',q:'Name a club Ian Holloway has managed (up to 2020).',
  a:['Blackpool|4','Queens Park Rangers|3|qpr','Crystal Palace|3|palace','Millwall|2','Plymouth Argyle|2|plymouth','Leicester City|2','Bristol Rovers|2','Grimsby Town|1']},
 {id:'fa-cup',cat:'FA Cup',q:'Name a club that won the FA Cup between 2000 and 2026.',
  a:['Arsenal|4','Chelsea|4','Manchester United|3|man utd,man united','Liverpool|3','Manchester City|3|man city','Leicester City|2','Crystal Palace|2|palace','Portsmouth|1|pompey','Wigan Athletic|1']},
 {id:'lg-cup',cat:'League Cup',q:'Name a club that won the League Cup between 2000 and 2026.',
  a:['Manchester City|4|man city','Liverpool|4','Manchester United|3|man utd,man united','Chelsea|3','Tottenham Hotspur|2|spurs','Newcastle United|2|toon','Leicester City|1','Blackburn Rovers|1','Middlesbrough|1|boro','Birmingham City|1','Swansea City|1']},
 {id:'laliga',cat:'Europe',q:'Name a club that won La Liga between 1990 and 2025.',
  a:['Real Madrid|4|madrid','Barcelona|4|barca','Atlético Madrid|3|atletico','Valencia|2','Deportivo La Coruña|1|deportivo,depor']},
 {id:'seriea',cat:'Europe',q:'Name a club that won Serie A between 1990 and 2025.',
  a:['Juventus|4|juve','Inter Milan|3|inter,internazionale','AC Milan|3|milan','Napoli|3','Roma|2|as roma','Lazio|2','Sampdoria|1']},
 {id:'bundes',cat:'Europe',q:'Name a club that won the Bundesliga between 1990 and 2025.',
  a:['Bayern Munich|4|bayern','Borussia Dortmund|4|dortmund,bvb','Bayer Leverkusen|3|leverkusen','Wolfsburg|2','VfB Stuttgart|2|stuttgart','Werder Bremen|2|bremen','Kaiserslautern|1']},
 {id:'ligue1',cat:'Europe',q:'Name a club that won Ligue 1 between 2000 and 2025.',
  a:['Paris Saint-Germain|4|psg,paris','Lyon|3|olympique lyonnais','Monaco|3','Lille|2','Marseille|2','Bordeaux|2','Montpellier|1','Nantes|1']},
 {id:'eng-mgr',cat:'Three Lions',p:1,q:'Name a permanent England men’s manager appointed since 1990.',
  a:['Gareth Southgate|4','Sven-Göran Eriksson|3|sven,sven eriksson','Fabio Capello|3','Roy Hodgson|3','Thomas Tuchel|3','Sam Allardyce|2|big sam','Steve McClaren|2','Kevin Keegan|2','Glenn Hoddle|2','Terry Venables|1|el tel','Graham Taylor|1']},
 {id:'eng-caps',cat:'Three Lions',p:1,q:'Name a player who won 100 or more caps for England’s men (up to mid-2025).',
  a:['Wayne Rooney|4','David Beckham|4','Steven Gerrard|3','Harry Kane|3','Frank Lampard|3','Peter Shilton|3','Ashley Cole|2','Bobby Charlton|2','Bobby Moore|2','Billy Wright|1']},
 {id:'eng-goals',cat:'Three Lions',p:1,q:'Name a player who scored 30 or more goals for England’s men (up to mid-2025).',
  a:['Harry Kane|4','Wayne Rooney|4','Gary Lineker|3','Alan Shearer|3','Michael Owen|3','Bobby Charlton|2','Jimmy Greaves|2','Tom Finney|1','Nat Lofthouse|1']},
 {id:'spoty',cat:'Three Lions',p:1,q:'Name a footballer who won BBC Sports Personality of the Year (up to 2026).',
  a:['David Beckham|4','Harry Kane|3','Paul Gascoigne|3|gazza','Michael Owen|3','Mary Earps|3|earps','Ryan Giggs|2','Bobby Moore|2']},
 {id:'cr7',cat:'Career path',q:'Name a club Cristiano Ronaldo has played for at senior level.',
  a:['Manchester United|4|man utd,man united','Real Madrid|4|madrid','Juventus|3|juve','Al Nassr|2','Sporting CP|1|sporting,sporting lisbon']},
 {id:'zlatan',cat:'Career path',q:'Name a club Zlatan Ibrahimović played for at senior level.',
  a:['Manchester United|4|man utd,man united','Paris Saint-Germain|4|psg,paris','AC Milan|3|milan','Barcelona|3|barca','Juventus|3|juve','Inter Milan|2|inter','Ajax|2','LA Galaxy|2|galaxy','Malmö FF|1']},
 {id:'becks',cat:'Career path',q:'Name a club David Beckham played for (loans count).',
  a:['Manchester United|4|man utd,man united','Real Madrid|4|madrid','LA Galaxy|3|galaxy','AC Milan|2|milan','Paris Saint-Germain|2|psg,paris','Preston North End|1|preston,pne']},
 {id:'henry',cat:'Career path',q:'Name a club Thierry Henry played for at senior level.',
  a:['Arsenal|4','Barcelona|3|barca','Juventus|2|juve','Monaco|2','New York Red Bulls|1|red bulls,ny red bulls']},
 {id:'rooney',cat:'Career path',q:'Name a club Wayne Rooney played for at senior level.',
  a:['Manchester United|4|man utd,man united','Everton|3','DC United|2','Derby County|2']},
 {id:'kane',cat:'Career path',q:'Name a club Harry Kane has played for (loans count).',
  a:['Tottenham Hotspur|4|spurs','Bayern Munich|4|bayern','Leicester City|2','Norwich City|2','Millwall|1','Leyton Orient|1|orient']},
 {id:'salah',cat:'Career path',q:'Name a club Mohamed Salah has played for at senior level.',
  a:['Trabzonspor|2|trabzon','Liverpool|4','Chelsea|3','Roma|3|as roma','Fiorentina|2','Basel|2|fc basel','Al Mokawloon|1|arab contractors,el mokawloon']},
 {id:'suarez',cat:'Career path',q:'Name a club Luis Suárez has played for at senior level.',
  a:['Liverpool|4','Barcelona|4|barca','Ajax|3','Inter Miami|3','Atlético Madrid|2|atletico','Groningen|1','Grêmio|1','Nacional|1']},
 {id:'bale',cat:'Career path',q:'Name a club Gareth Bale played for at senior level.',
  a:['Tottenham Hotspur|4|spurs','Real Madrid|4|madrid','Southampton|2|saints','Los Angeles FC|1|lafc']},
 {id:'neymar',cat:'Career path',q:'Name a club Neymar has played for at senior level.',
  a:['Barcelona|4|barca','Paris Saint-Germain|4|psg,paris','Santos|2','Al Hilal|2']},
 {id:'crouch',cat:'Career path',q:'Name a club Peter Crouch played for in the English league (loans count).',
  a:['Liverpool|4','Stoke City|3','Tottenham Hotspur|3|spurs','Portsmouth|3|pompey','Southampton|2|saints','Aston Villa|2|villa','Queens Park Rangers|2|qpr','Burnley|2','Norwich City|1']},
 {id:'keane',cat:'Career path',q:'Name a club Robbie Keane played for (loans count).',
  a:['Tottenham Hotspur|4|spurs','Liverpool|3','Leeds United|3','LA Galaxy|3|galaxy','Wolverhampton Wanderers|2|wolves','Coventry City|2','Inter Milan|2|inter','Celtic|2','West Ham United|2','Aston Villa|2|villa','ATK|1|atletico de kolkata']},
 {id:'mourinho',cat:'Dugout',q:'Name a club José Mourinho has managed (up to mid-2025).',
  a:['Chelsea|4','Manchester United|4|man utd,man united','Real Madrid|3|madrid','Inter Milan|3|inter','Porto|3','Tottenham Hotspur|3|spurs','Roma|2|as roma','Fenerbahçe|2','Benfica|2','União de Leiria|1|leiria']},
 {id:'boot',cat:'Golden Boot',p:1,q:'Name a player who won or shared the Premier League Golden Boot between 1992/93 and 2024/25.',
  a:['Mohamed Salah|4|mo salah','Harry Kane|4','Thierry Henry|4','Erling Haaland|4','Alan Shearer|4','Sergio Agüero|3|aguero,kun aguero','Robin van Persie|3|rvp,van persie','Didier Drogba|3','Luis Suárez|3','Cristiano Ronaldo|3|ronaldo','Jamie Vardy|3','Michael Owen|3','Son Heung-min|2|son,sonny','Sadio Mané|2|mane','Pierre-Emerick Aubameyang|2|aubameyang','Ruud van Nistelrooy|2|van nistelrooy','Jimmy Floyd Hasselbaink|2|hasselbaink','Nicolas Anelka|2','Dimitar Berbatov|2','Carlos Tevez|2','Andy Cole|2','Teddy Sheringham|1','Kevin Phillips|1|super kev','Dion Dublin|1','Chris Sutton|1','Dwight Yorke|1']},
 {id:'olympic',cat:'Olympics',q:'Name a country that won men’s Olympic football gold between 1984 and 2024.',
  a:['Brazil|4','Argentina|3','Spain|3','Nigeria|2','Mexico|2','Cameroon|2','France|2','Soviet Union|1|ussr']},
 {id:'home-nations',cat:'World Cup',q:'Name a team from the British Isles that has played at a men’s World Cup finals (up to 2022).',
  a:['England|4','Scotland|3','Wales|3','Northern Ireland|2','Republic of Ireland|2|ireland,eire']},
 {id:'scot-cup',cat:'Scotland',q:'Name a club that won the Scottish Cup between 2000 and 2025.',
  a:['Celtic|4','Rangers|4','Hearts|3|heart of midlothian','Hibernian|2|hibs','Aberdeen|2|dons','St Johnstone|2|saints','Dundee United|1|arabs','Inverness Caledonian Thistle|1|inverness,inverness ct,ict']},
 {id:'lancs',cat:'Seasiders',q:'Name the home ground of a Lancashire club that played in the Football League in 2024/25.',
  a:['Bloomfield Road|4','Turf Moor|3','Ewood Park|3','Deepdale|3','Highbury Stadium|2|highbury','Wham Stadium|1|crown ground,wham','Mazuma Mobile Stadium|1|globe arena,mazuma stadium,mazuma']},
 {id:'vardy',cat:'Career path',q:'Name a club Jamie Vardy played for before summer 2025.',
  a:['Leicester City|4','Fleetwood Town|2|fleetwood','FC Halifax Town|2|halifax,halifax town','Stocksbridge Park Steels|1|stocksbridge']},
 {id:'lampard',cat:'Career path',q:'Name a club Frank Lampard played for (loans count).',
  a:['Chelsea|4','West Ham United|3','Manchester City|2|man city','New York City FC|2|nycfc,new york city','Swansea City|1']},
 {id:'shearer',cat:'Career path',q:'Name a club Alan Shearer played for at senior level.',
  a:['Newcastle United|4|toon','Blackburn Rovers|3','Southampton|2|saints']},
 {id:'klopp',cat:'Dugout',q:'Name a club or country Jürgen Klopp has managed (up to November 2026).',
  a:['Liverpool|4','Borussia Dortmund|3|dortmund,bvb','Germany|2','Mainz|1|mainz 05']},
 {id:'ancelotti',cat:'Dugout',q:'Name a club or country Carlo Ancelotti has managed (up to mid-2025).',
  a:['Real Madrid|4|madrid','Chelsea|4','AC Milan|3|milan','Everton|3','Bayern Munich|3|bayern','Paris Saint-Germain|3|psg,paris','Juventus|2|juve','Napoli|2','Brazil|2','Parma|1','Reggiana|1']},
 {id:'pep',cat:'Dugout',q:'Name a club Pep Guardiola has played for or managed.',
  a:['Manchester City|4|man city','Barcelona|4|barca','Bayern Munich|3|bayern','Brescia|1','Roma|1|as roma','Al-Ahli|1|al ahli','Dorados|1|dorados de sinaloa']}
];

BANK.push(
 {id:'fergie',cat:'Dugout',q:'Name a club or country Sir Alex Ferguson managed.',
  a:['Manchester United|4|man utd,man united','Aberdeen|3|dons','Scotland|2','St Mirren|2','East Stirlingshire|1']},
 {id:'allardyce',cat:'Dugout',q:'Name a club or country Sam Allardyce has managed (up to 2023).',
  a:['Bolton Wanderers|4','West Ham United|3','Newcastle United|3|toon','Everton|3','England|3','Sunderland|3','Crystal Palace|2|palace','West Bromwich Albion|2|west brom,wba','Leeds United|2','Blackburn Rovers|2','Blackpool|2|seasiders','Notts County|1','Limerick|1','Preston North End|1|preston,pne']},
 {id:'bpl-mgrs',cat:'Seasiders',p:1,q:'Name a permanent Blackpool manager appointed between 2000 and 2024.',
  a:['Ian Holloway|4|ollie','Neil Critchley|3','Simon Grayson|3','Michael Appleton|2','Paul Ince|2','Steve Bruce|2','Mick McCarthy|2','Gary Bowyer|2','Steve McMahon|2','Colin Hendry|1','Terry McPhillips|1','Lee Clark|1','Neil McDonald|1','José Riga|1']},
 {id:'keegan',cat:'Career path',q:'Name a club Kevin Keegan played for.',
  a:['Liverpool|4','Newcastle United|3|toon','Southampton|2|saints','Hamburg|2|hamburger sv,hsv','Scunthorpe United|1']},
 {id:'drogba',cat:'Career path',q:'Name a club Didier Drogba played for at senior level.',
  a:['Chelsea|4','Marseille|3|om','Galatasaray|2|gala','Montreal Impact|2|montreal','Guingamp|1','Le Mans|1','Shanghai Shenhua|1|shanghai','Phoenix Rising|1|phoenix']},
 {id:'lukaku',cat:'Career path',q:'Name a club Romelu Lukaku has played for (loans count).',
  a:['Chelsea|4','Manchester United|4|man utd,man united','Everton|3','Inter Milan|3|inter','Roma|2|as roma','Napoli|2','Fenerbahçe|2|fenerbahce,fener','West Bromwich Albion|2|west brom,wba','Anderlecht|1']},
 {id:'anelka',cat:'Career path',q:'Name a club Nicolas Anelka played for (loans count).',
  a:['Chelsea|3','Arsenal|3','Manchester City|3|man city','Liverpool|2','Bolton Wanderers|2','Real Madrid|2|madrid','Paris Saint-Germain|2|psg,paris','West Bromwich Albion|2|west brom,wba','Fenerbahçe|1','Juventus|1|juve','Shanghai Shenhua|1|shanghai','Mumbai City|1|mumbai']},
 {id:'cesc',cat:'Career path',q:'Name a club Cesc Fàbregas played for.',
  a:['Arsenal|4','Barcelona|3|barca','Chelsea|3','Monaco|2','Como|1']},
 {id:'torres',cat:'Career path',q:'Name a club Fernando Torres played for (loans count).',
  a:['Liverpool|4','Chelsea|4','Atlético Madrid|3|atletico','AC Milan|2|milan','Sagan Tosu|1']},
 {id:'berbatov',cat:'Career path',q:'Name a club Dimitar Berbatov played for.',
  a:['Manchester United|4|man utd,man united','Tottenham Hotspur|3|spurs','Fulham|2','Bayer Leverkusen|2|leverkusen','Monaco|2','CSKA Sofia|1','PAOK|1','Kerala Blasters|1|kerala']},
 {id:'uel',cat:'Europa League',q:'Name a club that won the UEFA Cup or Europa League between 2000 and 2025.',
  a:['Sevilla|4','Chelsea|4','Manchester United|4|man utd,man united','Atlético Madrid|3|atletico','Liverpool|3','Porto|3','Tottenham Hotspur|3|spurs','Villarreal|2','Atalanta|2','Eintracht Frankfurt|2|frankfurt','Valencia|2','Galatasaray|2|gala','Zenit Saint Petersburg|1|zenit','Shakhtar Donetsk|1|shakhtar','CSKA Moscow|1','Feyenoord|1']},
 {id:'uecl',cat:'Conference League',q:'Name a club that won the Europa Conference League between 2022 and 2025.',
  a:['West Ham United|4|hammers','Chelsea|3','Roma|3|as roma','Olympiacos|1']},
 {id:'nations',cat:'Nations League',q:'Name a country that won the UEFA Nations League between 2019 and 2025.',
  a:['Portugal|3','Spain|3','France|3']},
 {id:'euro24-teams',cat:'Euro 2024',q:'Name one of the 24 countries that played at Euro 2024.',
  a:['England|4','Germany|4','France|4','Spain|4','Portugal|4','Italy|4','Netherlands|3|holland','Belgium|3','Scotland|3','Croatia|3','Denmark|3','Switzerland|2','Austria|2','Turkey|2|turkiye','Poland|2','Ukraine|2','Serbia|2','Hungary|2','Czech Republic|2|czechia','Romania|1','Slovakia|1','Slovenia|1','Albania|1','Georgia|1']},
 {id:'wc-semis',cat:'World Cup',q:'Name a country that reached a men’s World Cup semi-final in 2018 or 2022.',
  a:['France|4','England|3','Argentina|3','Croatia|3','Belgium|2','Morocco|2']},
 {id:'wsl',cat:'Women’s game',q:'Name a club that won the Women’s Super League between 2011 and 2024/25.',
  a:['Chelsea|4','Arsenal|3','Manchester City|2|man city','Liverpool|1']},
 {id:'stadia-names',cat:'Grounds',q:'Name a club that played Premier League home games at a ground with “Park” in its name (1992/93 to 2024/25).',
  a:['Everton|4','Newcastle United|4|toon','Aston Villa|3|villa','Crystal Palace|3|palace','Blackburn Rovers|3','Portsmouth|2|pompey','Derby County|2','Wimbledon|1','Middlesbrough|1|boro','Bolton Wanderers|1','Oldham Athletic|1']}
);

// Putting questions: multiple choice, d = difficulty (1 short putt, 2 mid-range, 3 long putt).
const PUTTS=[
 {d:1,q:'How many players does each team start a match with?',a:'11',w:['10','12','9']},
 {d:1,q:'Which club plays its home games at Anfield?',a:'Liverpool',w:['Everton','Leeds United','Manchester City']},
 {d:1,q:'What colour card means a player is sent off?',a:'Red',w:['Yellow','Blue','Green']},
 {d:1,q:'How long is a standard match, not counting stoppage time?',a:'90 minutes',w:['80 minutes','100 minutes','120 minutes']},
 {d:1,q:'Which country won the 2022 World Cup?',a:'Argentina',w:['France','Croatia','Brazil']},
 {d:1,q:'Which club is nicknamed the Gunners?',a:'Arsenal',w:['West Ham United','Chelsea','Tottenham Hotspur']},
 {d:1,q:'What colour do Blackpool wear at home?',a:'Tangerine',w:['Claret','Sky blue','Green']},
 {d:1,q:'How many points does a Premier League win earn?',a:'3',w:['2','1','4']},
 {d:1,q:'Where has the FA Cup final been played since 2007?',a:'Wembley',w:['Old Trafford','Villa Park','Millennium Stadium']},
 {d:1,q:'Which club did Erling Haaland join in 2022?',a:'Manchester City',w:['Real Madrid','Bayern Munich','Chelsea']},
 {d:1,q:'In which city do Celtic play?',a:'Glasgow',w:['Edinburgh','Aberdeen','Dundee']},
 {d:1,q:'What do you call three goals by one player in one match?',a:'Hat-trick',w:['Treble','Brace','Clean sheet']},
 {d:1,q:'Which country is Lionel Messi from?',a:'Argentina',w:['Spain','Uruguay','Brazil']},
 {d:1,q:'Which club won the Premier League in 2015/16 as 5,000-1 outsiders?',a:'Leicester City',w:['Southampton','West Ham United','Everton']},
 {d:1,q:'Which club is nicknamed the Toffees?',a:'Everton',w:['Burnley','Fulham','Wolves']},
 {d:1,q:'In what year did England win the World Cup?',a:'1966',w:['1970','1958','1990']},
 {d:2,q:'Which club won the first Premier League title in 1992/93?',a:'Manchester United',w:['Aston Villa','Blackburn Rovers','Arsenal']},
 {d:2,q:'Which team won the 2005 Champions League final in Istanbul?',a:'Liverpool',w:['AC Milan','Chelsea','Juventus']},
 {d:2,q:'Who managed Blackpool to promotion to the Premier League in 2010?',a:'Ian Holloway',w:['Simon Grayson','Neil Critchley','Steve McMahon']},
 {d:2,q:'Which country hosted the 2014 World Cup?',a:'Brazil',w:['Argentina','South Africa','Russia']},
 {d:2,q:'What is the name of Newcastle United’s ground?',a:'St James’ Park',w:['Stadium of Light','Riverside Stadium','Villa Park']},
 {d:2,q:'Who won the 2018 Ballon d’Or, ending the Messi–Ronaldo run?',a:'Luka Modrić',w:['Mohamed Salah','Antoine Griezmann','Kylian Mbappé']},
 {d:2,q:'Which club have won the most European Cups and Champions Leagues?',a:'Real Madrid',w:['AC Milan','Bayern Munich','Liverpool']},
 {d:2,q:'Who scored the “Hand of God” goal against England in 1986?',a:'Diego Maradona',w:['Jorge Valdano','Gabriel Batistuta','Mario Kempes']},
 {d:2,q:'Which country won Euro 2016?',a:'Portugal',w:['France','Germany','Wales']},
 {d:2,q:'Which Blackpool legend won the first ever Ballon d’Or in 1956?',a:'Stanley Matthews',w:['Stan Mortensen','Jimmy Armfield','Alan Ball']},
 {d:2,q:'Who managed Leicester City to the 2015/16 title?',a:'Claudio Ranieri',w:['Nigel Pearson','Brendan Rodgers','Craig Shakespeare']},
 {d:2,q:'Which team did Blackpool beat in the 1953 FA Cup final?',a:'Bolton Wanderers',w:['Preston North End','Burnley','Newcastle United']},
 {d:2,q:'In which year did the Premier League kick off?',a:'1992',w:['1990','1993','1988']},
 {d:2,q:'Who scored the winning penalty in the 2012 Champions League final?',a:'Didier Drogba',w:['Frank Lampard','Juan Mata','Ashley Cole']},
 {d:2,q:'Which country did Jimmy Armfield captain?',a:'England',w:['Scotland','Wales','Republic of Ireland']},
 {d:2,q:'Who became the first manager to win the Premier League with Chelsea?',a:'José Mourinho',w:['Carlo Ancelotti','Claudio Ranieri','Antonio Conte']},
 {d:3,q:'Who scored the fastest Premier League goal, after 7.69 seconds in 2019?',a:'Shane Long',w:['Ledley King','Alan Shearer','Christian Eriksen']},
 {d:3,q:'Which club holds the Premier League points record of 100?',a:'Manchester City',w:['Liverpool','Chelsea','Arsenal']},
 {d:3,q:'Who is the Premier League’s all-time top scorer?',a:'Alan Shearer',w:['Harry Kane','Wayne Rooney','Andy Cole']},
 {d:3,q:'Who scored Blackpool’s winner in the 2010 Championship play-off final?',a:'Brett Ormerod',w:['Charlie Adam','Gary Taylor-Fletcher','DJ Campbell']},
 {d:3,q:'Which club won the first FA Cup final in 1872?',a:'Wanderers',w:['Royal Engineers','Old Etonians','Blackburn Rovers']},
 {d:3,q:'Which country won the first World Cup in 1930?',a:'Uruguay',w:['Argentina','Brazil','Italy']},
 {d:3,q:'Who won the Golden Ball at the 2006 World Cup?',a:'Zinedine Zidane',w:['Fabio Cannavaro','Andrea Pirlo','Miroslav Klose']},
 {d:3,q:'How many Premier League goals did Erling Haaland score in 2022/23?',a:'36',w:['34','32','38']},
 {d:3,q:'Agüero’s 93:20 title winner in 2012 came against which club?',a:'Queens Park Rangers',w:['Sunderland','Stoke City','Newcastle United']},
 {d:3,q:'Against which club did a 16-year-old Wayne Rooney score his first Premier League goal?',a:'Arsenal',w:['Liverpool','Chelsea','Leeds United']},
 {d:3,q:'Who scored the first ever Premier League goal in 1992?',a:'Brian Deane',w:['Alan Shearer','Mark Hughes','Teddy Sheringham']},
 {d:3,q:'How many league games did Arsenal’s Invincibles play unbeaten in 2003/04?',a:'38',w:['36','40','42']},
 {d:3,q:'Which club did Arsène Wenger manage immediately before Arsenal?',a:'Nagoya Grampus',w:['Monaco','Paris Saint-Germain','Marseille']},
 {d:3,q:'Which country hosted the first Women’s World Cup in 1991?',a:'China',w:['USA','Sweden','Norway']},
 {d:3,q:'Who captained Blackpool to the 1953 FA Cup win?',a:'Harry Johnston',w:['Stanley Matthews','Stan Mortensen','Jimmy Armfield']},
 {d:3,q:'Which goalkeeper was in goal for Leicester throughout their 2015/16 title season?',a:'Kasper Schmeichel',w:['Ben Hamer','Mark Schwarzer','Ron-Robert Zieler']}
];
BANK.push(
 {id:'euro-final',cat:'Euros',q:'Name a country that reached a men’s Euros final between 1960 and 2024.',
  a:['Spain|4','Germany|4|west germany','Italy|3','France|3','England|3','Portugal|3','Netherlands|2|holland','Denmark|2','Greece|2','Soviet Union|2|ussr','Czechoslovakia|1','Czech Republic|1|czechia','Yugoslavia|1','Belgium|1']},
 {id:'wc-euro-double',cat:'World Cup',q:'Name a country that has won both the men’s World Cup and the Euros (up to 2026).',
  a:['Spain|4','Germany|3|west germany','France|3','Italy|2']},
 {id:'champ-2425',cat:'EFL',q:'Name one of the 24 clubs in the 2024/25 Championship.',
  a:['Leeds United|4','Burnley|4','Sunderland|4','Sheffield United|3|sheff utd,blades','Middlesbrough|3|boro','West Bromwich Albion|3|west brom,wba','Norwich City|3','Coventry City|3','Watford|3','Sheffield Wednesday|2|sheff wed,wednesday','Stoke City|2','Swansea City|2','Cardiff City|2','Hull City|2','Millwall|2','Bristol City|2','Blackburn Rovers|2','Preston North End|2|preston,pne','Luton Town|2','Derby County|2','Portsmouth|2|pompey','Queens Park Rangers|2|qpr','Plymouth Argyle|1','Oxford United|1']},
 {id:'l1-2425',cat:'Seasiders',q:'Name one of the 24 clubs in League One in 2024/25.',
  a:['Blackpool|4|seasiders','Birmingham City|4|blues','Wrexham|4','Bolton Wanderers|3','Huddersfield Town|3','Reading|3','Charlton Athletic|3','Barnsley|3','Wigan Athletic|3','Stockport County|2','Wycombe Wanderers|2','Leyton Orient|2|orient','Lincoln City|2','Rotherham United|2','Peterborough United|2|posh','Exeter City|2','Bristol Rovers|2','Mansfield Town|2','Stevenage|1','Northampton Town|1|cobblers','Burton Albion|1','Crawley Town|1','Cambridge United|1','Shrewsbury Town|1']},
 {id:'pfa',cat:'Awards',p:1,q:'Name a winner of the PFA Players’ Player of the Year between 2010 and 2025.',
  a:['Mohamed Salah|4|mo salah','Kevin De Bruyne|4|kdb','Gareth Bale|3','Virgil van Dijk|3|vvd','Erling Haaland|3','Wayne Rooney|3','Luis Suárez|3','Eden Hazard|2','Riyad Mahrez|2','N’Golo Kanté|2|kante,ngolo kante','Phil Foden|2','Robin van Persie|2|rvp']},
 {id:'redknapp',cat:'Dugout',q:'Name a club or country Harry Redknapp has managed.',
  a:['Tottenham Hotspur|4|spurs','West Ham United|4|hammers','Portsmouth|3|pompey','Queens Park Rangers|2|qpr','Southampton|2|saints','Bournemouth|2|afc bournemouth','Birmingham City|2','Jordan|1']},
 {id:'rodgers',cat:'Dugout',q:'Name a club Brendan Rodgers has managed (up to mid-2025).',
  a:['Liverpool|4','Celtic|4','Leicester City|3','Swansea City|3','Watford|2','Reading|2']},
 {id:'conte',cat:'Dugout',q:'Name a club or country Antonio Conte has managed (up to mid-2025).',
  a:['Chelsea|4','Tottenham Hotspur|4|spurs','Juventus|3|juve','Inter Milan|3|inter','Italy|3','Napoli|2','Atalanta|1','Siena|1','Bari|1','Arezzo|1']},
 {id:'arteta',cat:'Career path',q:'Name a club Mikel Arteta played for at senior level (loans count).',
  a:['Arsenal|4','Everton|3','Rangers|2','Real Sociedad|2|sociedad','Paris Saint-Germain|2|psg,paris','Barcelona|1|barca']},
 {id:'schmeichel',cat:'Career path',q:'Name a club Peter Schmeichel played for.',
  a:['Manchester United|4|man utd,man united','Aston Villa|2|villa','Manchester City|2|man city','Sporting CP|2|sporting,sporting lisbon','Brøndby|2|brondby','Hvidovre|1']},
 {id:'defoe',cat:'Career path',q:'Name a club Jermain Defoe played for (loans count).',
  a:['Tottenham Hotspur|4|spurs','West Ham United|3','Sunderland|3','Portsmouth|3|pompey','Bournemouth|2|afc bournemouth','Rangers|2','Toronto FC|1|toronto']},
 {id:'wc-hosts-2026',cat:'World Cup',q:'Name one of the three host countries of the 2026 World Cup.',
  a:['USA|4|united states,america','Mexico|3','Canada|3']},
 {id:'cl-eng',cat:'Champions League',q:'Name an English club that has won the European Cup or Champions League (up to 2026).',
  a:['Liverpool|4','Manchester United|4|man utd,man united','Chelsea|4','Manchester City|3|man city','Nottingham Forest|2|forest','Aston Villa|1|villa']},
 {id:'scot-wc',cat:'Three Lions',q:'Name a home nation that has played at a men’s Euros (up to 2024).',
  a:['England|4','Scotland|3','Wales|3','Northern Ireland|2']},
 {id:'kits',cat:'Grounds',q:'Name a Premier League club (2024/25) that plays home games mainly in red.',
  a:['Liverpool|4','Arsenal|4','Manchester United|4|man utd,man united','Nottingham Forest|2|forest','Bournemouth|2|afc bournemouth','Brentford|2','Southampton|2|saints','Crystal Palace|1|palace']}
);
PUTTS.push(
 {d:1,q:'Which country won the 2026 World Cup?',a:'Spain',w:['Argentina','France','Brazil']},
 {d:1,q:'Which club won the 2025/26 Premier League?',a:'Arsenal',w:['Manchester City','Liverpool','Chelsea']},
 {d:2,q:'Which Turkish club did Mohamed Salah join in 2026?',a:'Trabzonspor',w:['Galatasaray','Fenerbahçe','Beşiktaş']},
 {d:2,q:'Who won the 2026 Ballon d’Or?',a:'Harry Kane',w:['Lamine Yamal','Kylian Mbappé','Rodri']},
 {d:2,q:'Who won the Golden Boot at the 2026 World Cup?',a:'Kylian Mbappé',w:['Lionel Messi','Harry Kane','Lamine Yamal']},
 {d:2,q:'Which club won the 2026 Champions League?',a:'Paris Saint-Germain',w:['Arsenal','Real Madrid','Bayern Munich']},
 {d:2,q:'Who won the 2026 FA Cup?',a:'Manchester City',w:['Chelsea','Arsenal','Southampton']},
 {d:2,q:'Who won the 2025 Ballon d’Or?',a:'Ousmane Dembélé',w:['Lamine Yamal','Mohamed Salah','Raphinha']},
 {d:3,q:'Who won the Golden Ball at the 2026 World Cup?',a:'Rodri',w:['Lionel Messi','Kylian Mbappé','Pedri']},
 {d:3,q:'Who did PSG beat in the 2026 Champions League final?',a:'Arsenal',w:['Real Madrid','Inter Milan','Barcelona']},
 {d:3,q:'Which club did Romelu Lukaku join in August 2026?',a:'Fenerbahçe',w:['Galatasaray','Al Hilal','Roma']},
 {d:3,q:'Who beat Arsenal in the 2026 League Cup final?',a:'Manchester City',w:['Chelsea','Liverpool','Newcastle United']},
 {d:1,q:'Which country hosted Euro 2024?',a:'Germany',w:['France','Spain','England']},
 {d:1,q:'Which club plays at Bloomfield Road?',a:'Blackpool',w:['Preston North End','Fleetwood Town','Burnley']},
 {d:1,q:'Which Premier League club is nicknamed the Magpies?',a:'Newcastle United',w:['Sunderland','Everton','Fulham']},
 {d:1,q:'How many kicks does each team take in a standard penalty shoot-out before sudden death?',a:'5',w:['3','7','10']},
 {d:1,q:'Which country won Euro 2024?',a:'Spain',w:['England','Germany','France']},
 {d:1,q:'What colour do Liverpool wear at home?',a:'Red',w:['Blue','White','Green']},
 {d:2,q:'Who scored a hat-trick in the 1966 World Cup final?',a:'Geoff Hurst',w:['Bobby Charlton','Martin Peters','Roger Hunt']},
 {d:2,q:'Which club did David Beckham join from Manchester United in 2003?',a:'Real Madrid',w:['Barcelona','AC Milan','LA Galaxy']},
 {d:2,q:'Which Premier League club plays at the Amex Stadium?',a:'Brighton & Hove Albion',w:['Bournemouth','Brentford','Southampton']},
 {d:2,q:'Who won the 2023/24 Premier League?',a:'Manchester City',w:['Arsenal','Liverpool','Aston Villa']},
 {d:2,q:'Which country did Blackpool’s Charlie Adam play for?',a:'Scotland',w:['England','Wales','Republic of Ireland']},
 {d:2,q:'Which goalkeeper captained Spain to Euro 2008 and the 2010 World Cup?',a:'Iker Casillas',w:['Víctor Valdés','Pepe Reina','David de Gea']},
 {d:3,q:'Who knocked England out of Euro 96 on penalties?',a:'Germany',w:['Spain','Netherlands','Czech Republic']},
 {d:3,q:'Who scored the winner in the 2014 World Cup final?',a:'Mario Götze',w:['Thomas Müller','André Schürrle','Miroslav Klose']},
 {d:3,q:'Blackpool opened their 2010/11 Premier League season with a 4–0 win at which club?',a:'Wigan Athletic',w:['Stoke City','Fulham','Wolves']},
 {d:3,q:'Which club finished 2007/08 with a Premier League-record low of 11 points?',a:'Derby County',w:['Sunderland','Aston Villa','Sheffield United']},
 {d:3,q:'Who holds the record for most Premier League assists?',a:'Ryan Giggs',w:['Kevin De Bruyne','Cesc Fàbregas','Wayne Rooney']},
 {d:3,q:'Who scored the fastest Premier League hat-trick, in 2 minutes 56 seconds?',a:'Sadio Mané',w:['Robbie Fowler','Harry Kane','Sergio Agüero']}
);

// ---- Big expansion, November 2026 ----
BANK.push(
 // Career paths (clubs at senior level, loans count)
 {id:'r9',cat:'Career path',q:'Name a club Ronaldo (the Brazilian, R9) played for.',
  a:['Real Madrid|4','Barcelona|4|barca','Inter Milan|3|inter','AC Milan|2|milan','PSV Eindhoven|2|psv','Corinthians|1','Cruzeiro|1']},
 {id:'zidane-p',cat:'Career path',q:'Name a club Zinedine Zidane played for.',
  a:['Real Madrid|4','Juventus|4|juve','Bordeaux|2','Cannes|1']},
 {id:'pirlo',cat:'Career path',q:'Name a club Andrea Pirlo played for (loans count).',
  a:['Juventus|4|juve','AC Milan|4|milan','Inter Milan|2|inter','Brescia|2','New York City FC|2|nycfc,new york city','Reggina|1']},
 {id:'buffon',cat:'Career path',q:'Name a club Gianluigi Buffon played for.',
  a:['Juventus|4|juve','Parma|3','Paris Saint-Germain|2|psg,paris']},
 {id:'messi-c',cat:'Career path',q:'Name a club Lionel Messi has played for (up to 2025).',
  a:['Barcelona|4|barca','Paris Saint-Germain|3|psg,paris','Inter Miami|3|miami']},
 {id:'modric',cat:'Career path',q:'Name a club Luka Modrić has played for (loans count, up to 2025).',
  a:['Real Madrid|4','Tottenham Hotspur|3|spurs,tottenham','Dinamo Zagreb|2','AC Milan|2|milan','Zrinjski Mostar|1|zrinjski','Inter Zaprešić|1|inter zapresic']},
 {id:'benzema',cat:'Career path',q:'Name a club Karim Benzema has played for (up to 2025).',
  a:['Real Madrid|4','Lyon|3|olympique lyonnais','Al-Ittihad|2|al ittihad,ittihad']},
 {id:'hazard',cat:'Career path',q:'Name a club Eden Hazard played for.',
  a:['Chelsea|4','Real Madrid|3','Lille|2']},
 {id:'rvp',cat:'Career path',q:'Name a club Robin van Persie played for.',
  a:['Arsenal|4','Manchester United|4|man utd,man united','Feyenoord|2','Fenerbahçe|1|fenerbahce']},
 {id:'owen',cat:'Career path',q:'Name a club Michael Owen played for.',
  a:['Liverpool|4','Real Madrid|3','Newcastle United|3|newcastle','Manchester United|2|man utd,man united','Stoke City|1|stoke']},
 {id:'ashley-cole',cat:'Career path',q:'Name a club Ashley Cole played for (loans count).',
  a:['Arsenal|4','Chelsea|4','Roma|2','LA Galaxy|2|galaxy','Derby County|1|derby','Crystal Palace|1|palace']},
 {id:'sturridge',cat:'Career path',q:'Name a club Daniel Sturridge played for (loans count).',
  a:['Liverpool|4','Chelsea|3','Manchester City|3|man city','Bolton Wanderers|2|bolton','West Bromwich Albion|2|west brom,wba','Trabzonspor|1','Perth Glory|1']},
 {id:'milner',cat:'Career path',q:'Name a club James Milner has played for (loans count, up to 2025).',
  a:['Liverpool|4','Manchester City|4|man city','Aston Villa|3|villa','Leeds United|3|leeds','Newcastle United|3|newcastle','Brighton & Hove Albion|2|brighton','Swindon Town|1|swindon']},
 {id:'heskey',cat:'Career path',q:'Name a club Emile Heskey played for.',
  a:['Liverpool|4','Leicester City|3|leicester','Aston Villa|3|villa','Birmingham City|2|birmingham','Wigan Athletic|2|wigan','Bolton Wanderers|1|bolton','Newcastle Jets|1']},
 {id:'bellamy',cat:'Career path',q:'Name a club Craig Bellamy played for (loans count).',
  a:['Liverpool|4','Newcastle United|3|newcastle','Manchester City|3|man city','West Ham United|2|west ham','Blackburn Rovers|2|blackburn','Cardiff City|2|cardiff','Celtic|2','Coventry City|1|coventry','Norwich City|1|norwich']},
 {id:'sterling',cat:'Career path',q:'Name a club Raheem Sterling has played for (loans count, up to mid-2025).',
  a:['Manchester City|4|man city','Liverpool|4','Chelsea|3','Arsenal|2']},
 {id:'lewa',cat:'Career path',q:'Name a club Robert Lewandowski has played for (up to 2025).',
  a:['Bayern Munich|4|bayern','Barcelona|4|barca','Borussia Dortmund|3|dortmund,bvb','Lech Poznań|2|lech poznan,lech','Znicz Pruszków|1|znicz pruszkow,znicz','Delta Warsaw|1|delta warszawa']},
 {id:'higuain',cat:'Career path',q:'Name a club Gonzalo Higuaín played for (loans count).',
  a:['Real Madrid|4','Juventus|4|juve','Napoli|3','Chelsea|2','AC Milan|2|milan','River Plate|2|river','Inter Miami|1|miami']},
 {id:'falcao',cat:'Career path',q:'Name a club Radamel Falcao played for (loans count, up to 2025).',
  a:['Atlético Madrid|4|atletico madrid,atletico','Manchester United|3|man utd,man united','Monaco|3','Chelsea|3','Porto|3','River Plate|2|river','Galatasaray|2','Rayo Vallecano|1|rayo','Millonarios|1']},
 {id:'dimaria',cat:'Career path',q:'Name a club Ángel Di María has played for (up to 2025).',
  a:['Real Madrid|4','Paris Saint-Germain|4|psg,paris','Manchester United|3|man utd,man united','Benfica|3','Juventus|2|juve','Rosario Central|1']},
 {id:'coutinho',cat:'Career path',q:'Name a club Philippe Coutinho has played for (loans count, up to 2025).',
  a:['Liverpool|4','Barcelona|4|barca','Bayern Munich|3|bayern','Aston Villa|3|villa','Inter Milan|2|inter','Espanyol|1','Vasco da Gama|1|vasco','Al-Duhail|1|al duhail']},
 {id:'mane',cat:'Career path',q:'Name a club Sadio Mané has played for (up to mid-2025).',
  a:['Liverpool|4','Bayern Munich|3|bayern','Southampton|3|saints','Al-Nassr|2|al nassr','Red Bull Salzburg|2|salzburg','Metz|1']},
 {id:'son',cat:'Career path',q:'Name a club Son Heung-min has played for (up to 2025).',
  a:['Tottenham Hotspur|4|spurs,tottenham','Bayer Leverkusen|2|leverkusen','Hamburg|2|hamburger sv,hsv','Los Angeles FC|2|lafc,la fc']},
 {id:'silva-d',cat:'Career path',q:'Name a club David Silva played for (loans count).',
  a:['Manchester City|4|man city','Valencia|3','Real Sociedad|2|sociedad','Celta Vigo|1|celta','Eibar|1']},
 {id:'aguero',cat:'Career path',q:'Name a club Sergio Agüero played for.',
  a:['Manchester City|4|man city','Atlético Madrid|3|atletico madrid,atletico','Barcelona|2|barca','Independiente|1']},
 {id:'tevez',cat:'Career path',q:'Name a club Carlos Tevez played for.',
  a:['Manchester United|4|man utd,man united','Manchester City|4|man city','West Ham United|3|west ham','Juventus|3|juve','Boca Juniors|2|boca','Corinthians|1','Shanghai Shenhua|1']},
 {id:'mata',cat:'Career path',q:'Name a club Juan Mata has played for (up to 2025).',
  a:['Chelsea|4','Manchester United|4|man utd,man united','Valencia|2','Galatasaray|1','Vissel Kobe|1','Western Sydney Wanderers|1|western sydney']},
 {id:'xabi-p',cat:'Career path',q:'Name a club Xabi Alonso played for (loans count).',
  a:['Liverpool|4','Real Madrid|4','Bayern Munich|3|bayern','Real Sociedad|2|sociedad','Eibar|1']},
 {id:'ronaldinho',cat:'Career path',q:'Name a club Ronaldinho played for.',
  a:['Barcelona|4|barca','AC Milan|3|milan','Paris Saint-Germain|3|psg,paris','Grêmio|2|gremio','Flamengo|2','Atlético Mineiro|1|atletico mineiro','Querétaro|1|queretaro','Fluminense|1']},
 {id:'kaka',cat:'Career path',q:'Name a club Kaká played for.',
  a:['AC Milan|4|milan','Real Madrid|4','São Paulo|2|sao paulo','Orlando City|2|orlando']},
 {id:'etoo',cat:'Career path',q:'Name a club Samuel Eto’o played for (loans count).',
  a:['Barcelona|4|barca','Inter Milan|3|inter','Chelsea|3','Everton|2','Real Madrid|2','Mallorca|2','Anzhi Makhachkala|1|anzhi','Sampdoria|1','Espanyol|1','Leganés|1|leganes','Antalyaspor|1','Konyaspor|1','Qatar SC|1']},
 {id:'adebayor',cat:'Career path',q:'Name a club Emmanuel Adebayor played for (loans count).',
  a:['Arsenal|4','Manchester City|3|man city','Tottenham Hotspur|3|spurs,tottenham','Real Madrid|2','Crystal Palace|2|palace','Monaco|2','Metz|1','İstanbul Başakşehir|1|istanbul basaksehir,basaksehir','Kayserispor|1','Olimpia|1']},
 {id:'pogba',cat:'Career path',q:'Name a club Paul Pogba has played for at senior level (up to 2025).',
  a:['Manchester United|4|man utd,man united','Juventus|4|juve','Monaco|2']},
 {id:'kante',cat:'Career path',q:'Name a club N’Golo Kanté has played for (up to mid-2025).',
  a:['Chelsea|4','Leicester City|4|leicester','Al-Ittihad|2|al ittihad,ittihad','Caen|2','Boulogne|1']},

 // Dugout
 {id:'benitez',cat:'Dugout',q:'Name a club Rafael Benítez managed (up to mid-2025).',
  a:['Liverpool|4','Chelsea|3','Real Madrid|3','Newcastle United|3|newcastle','Everton|3','Valencia|3','Inter Milan|2|inter','Napoli|2','Celta Vigo|1|celta','Dalian Professional|1|dalian yifang,dalian','Tenerife|1','Extremadura|1','Osasuna|1','Real Valladolid|1|valladolid']},
 {id:'wenger',cat:'Dugout',q:'Name a club Arsène Wenger managed.',
  a:['Arsenal|4','Monaco|2','Nagoya Grampus|1|nagoya','Nancy|1']},
 {id:'moyes',cat:'Dugout',q:'Name a club David Moyes has managed (up to 2025).',
  a:['Everton|4','Manchester United|4|man utd,man united','West Ham United|3|west ham','Sunderland|2','Real Sociedad|2|sociedad','Preston North End|2|preston,pne']},
 {id:'poch',cat:'Dugout',q:'Name a club or country Mauricio Pochettino has been appointed to manage (up to November 2026).',
  a:['Tottenham Hotspur|4|spurs,tottenham','Chelsea|3','Paris Saint-Germain|3|psg,paris','Southampton|3|saints','Manchester United|2|man utd,man united,united','USA|2|united states,america,usmnt','Espanyol|1']},
 {id:'tuchel',cat:'Dugout',q:'Name a club or country Thomas Tuchel has managed (up to 2025).',
  a:['Chelsea|4','England|4','Bayern Munich|3|bayern','Paris Saint-Germain|3|psg,paris','Borussia Dortmund|3|dortmund,bvb','Mainz|1|mainz 05']},
 {id:'simeone',cat:'Dugout',q:'Name a club Diego Simeone has managed (up to 2025).',
  a:['Atlético Madrid|4|atletico madrid,atletico','River Plate|2|river','Racing Club|1|racing','Estudiantes|1','San Lorenzo|1','Catania|1']},
 {id:'capello',cat:'Dugout',q:'Name a club or country Fabio Capello managed.',
  a:['England|4','Real Madrid|3','AC Milan|3|milan','Juventus|3|juve','Roma|2','Russia|2','Jiangsu Suning|1|jiangsu']},
 {id:'howe',cat:'Dugout',q:'Name a club Eddie Howe has managed (up to 2025).',
  a:['Newcastle United|4|newcastle','Bournemouth|3|afc bournemouth','Burnley|2']},
 {id:'ange',cat:'Dugout',q:'Name a club or country Ange Postecoglou has managed (up to 2025).',
  a:['Tottenham Hotspur|4|spurs,tottenham','Celtic|3','Nottingham Forest|3|forest','Australia|3','Yokohama F. Marinos|2|yokohama,yokohama marinos','Brisbane Roar|1|brisbane','Melbourne Victory|1','South Melbourne|1','Panachaiki|1']},
 {id:'solskjaer',cat:'Dugout',q:'Name a club Ole Gunnar Solskjær has managed (up to 2025).',
  a:['Manchester United|4|man utd,man united','Cardiff City|2|cardiff','Molde|2','Beşiktaş|2|besiktas']},
 {id:'mancini',cat:'Dugout',q:'Name a club or country Roberto Mancini has managed (up to 2025).',
  a:['Manchester City|4|man city','Italy|3','Inter Milan|3|inter','Lazio|2','Galatasaray|2','Zenit Saint Petersburg|2|zenit','Saudi Arabia|2','Fiorentina|1']},
 {id:'tenhag',cat:'Dugout',q:'Name a club Erik ten Hag has managed (up to 2025).',
  a:['Manchester United|4|man utd,man united','Ajax|3','Bayer Leverkusen|2|leverkusen','Utrecht|2','Go Ahead Eagles|1']},

 // Internationals
 {id:'wc14-semis',cat:'World Cup',q:'Name one of the four semi-finalists at the 2014 World Cup.',
  a:['Germany|4','Argentina|4','Brazil|3','Netherlands|2|holland']},
 {id:'wc10-semis',cat:'World Cup',q:'Name one of the four semi-finalists at the 2010 World Cup.',
  a:['Spain|4','Netherlands|4|holland','Germany|3','Uruguay|2']},
 {id:'wc06-semis',cat:'World Cup',q:'Name one of the four semi-finalists at the 2006 World Cup.',
  a:['Italy|4','France|4','Germany|3','Portugal|2']},
 {id:'wc02-semis',cat:'World Cup',q:'Name one of the four semi-finalists at the 2002 World Cup.',
  a:['Brazil|4','Germany|4','South Korea|2|korea','Turkey|1|turkiye']},
 {id:'wc-ball',cat:'World Cup',p:1,q:'Name a winner of the World Cup Golden Ball (best player) between 1990 and 2022.',
  a:['Lionel Messi|4','Luka Modrić|3|modric','Zinedine Zidane|3','Ronaldo|3|r9','Oliver Kahn|2','Diego Forlán|2|forlan','Romário|1|romario','Salvatore Schillaci|1|toto schillaci']},
 {id:'eng-wc-scorers',cat:'Three Lions',p:1,q:'Name a player who scored for England at a World Cup between 2002 and 2022 (own goals don’t count).',
  a:['Harry Kane|4','Bukayo Saka|3','Marcus Rashford|3','Steven Gerrard|3','David Beckham|3','Michael Owen|3','Wayne Rooney|3','Jude Bellingham|3','Raheem Sterling|2','Jesse Lingard|2','Harry Maguire|2','Kieran Trippier|2','John Stones|2','Peter Crouch|2','Joe Cole|2','Jermain Defoe|2','Daniel Sturridge|2','Phil Foden|2','Jack Grealish|2','Jordan Henderson|2','Rio Ferdinand|1','Sol Campbell|1','Emile Heskey|1','Matthew Upson|1','Dele Alli|1|dele']},
 {id:'euro20-semis',cat:'Euros',q:'Name one of the four semi-finalists at Euro 2020 (played in 2021).',
  a:['England|4','Italy|4','Spain|3','Denmark|2']},
 {id:'euro16-semis',cat:'Euros',q:'Name one of the four semi-finalists at Euro 2016.',
  a:['Portugal|4','France|4','Germany|3','Wales|2']},
 {id:'euro24-semis',cat:'Euro 2024',q:'Name one of the four semi-finalists at Euro 2024.',
  a:['Spain|4','England|4','France|3','Netherlands|2|holland']},
 {id:'euro24-boot',cat:'Euro 2024',p:1,q:'Name one of the six players who shared the Euro 2024 Golden Boot on three goals.',
  a:['Harry Kane|4','Jamal Musiala|3','Dani Olmo|3','Cody Gakpo|2','Georges Mikautadze|1','Ivan Schranz|1']},
 {id:'copa-90',cat:'Copa América',q:'Name a country that won the Copa América between 1990 and 2024.',
  a:['Argentina|4','Brazil|4','Uruguay|3','Chile|2','Colombia|2']},
 {id:'wc-africa-qf',cat:'World Cup',q:'Name an African country that reached a men’s World Cup quarter-final (up to 2022).',
  a:['Morocco|4','Ghana|3','Senegal|2','Cameroon|2']},
 {id:'ballon-f',cat:'Women’s game',p:1,q:'Name a winner of the women’s Ballon d’Or between 2018 and 2025.',
  a:['Aitana Bonmatí|4|bonmati,aitana','Alexia Putellas|3|alexia','Megan Rapinoe|2','Ada Hegerberg|2']},

 // Club football
 {id:'ucl-finalists',cat:'Champions League',q:'Name a club that played in a Champions League final between 2000 and 2025.',
  a:['Real Madrid|4','Liverpool|4','Barcelona|4|barca','Manchester United|4|man utd,man united','Chelsea|4','Bayern Munich|4|bayern','Manchester City|3|man city','Juventus|3|juve','AC Milan|3|milan','Inter Milan|3|inter','Paris Saint-Germain|3|psg,paris','Borussia Dortmund|3|dortmund,bvb','Tottenham Hotspur|3|spurs,tottenham','Atlético Madrid|3|atletico madrid,atletico','Arsenal|3','Porto|2','Monaco|2','Valencia|2','Bayer Leverkusen|1|leverkusen']},
 {id:'uefa-eng',cat:'Europe',q:'Name an English club that has won the UEFA Cup or Europa League (up to 2025).',
  a:['Liverpool|4','Chelsea|4','Manchester United|3|man utd,man united','Tottenham Hotspur|3|spurs,tottenham','Ipswich Town|1|ipswich']},
 {id:'cwc-eng',cat:'Europe',q:'Name an English club that won the European Cup Winners’ Cup (1961 to 1999).',
  a:['Chelsea|3','Manchester United|3|man utd,man united','Arsenal|3','Tottenham Hotspur|2|spurs,tottenham','Everton|2','West Ham United|2|west ham','Manchester City|2|man city']},
 {id:'scot-euro',cat:'Scotland',q:'Name a Scottish club that has won a major UEFA trophy.',
  a:['Celtic|4','Rangers|3','Aberdeen|2']},
 {id:'scot-champs',cat:'Scotland',q:'Name a club that won the Scottish top flight between 1980 and 2025.',
  a:['Celtic|4','Rangers|4','Aberdeen|2','Dundee United|1']},
 {id:'bundes-2000',cat:'Europe',q:'Name a club other than Bayern Munich that won the Bundesliga between 2000 and 2025.',
  a:['Borussia Dortmund|4|dortmund,bvb','Bayer Leverkusen|3|leverkusen','Wolfsburg|2','Werder Bremen|2|bremen','Stuttgart|1|vfb stuttgart']},
 {id:'eredivisie',cat:'Europe',q:'Name a club that won the Eredivisie (Dutch league) between 2000 and 2025.',
  a:['Ajax|4','PSV Eindhoven|4|psv','Feyenoord|3','AZ Alkmaar|2|az','Twente|1|fc twente']},
 {id:'portugal-champ',cat:'Europe',q:'Name a club that won the Portuguese league between 2000 and 2025.',
  a:['Porto|4','Benfica|4','Sporting CP|3|sporting,sporting lisbon','Boavista|1']},
 {id:'champ-winners',cat:'EFL',q:'Name a club that won the Championship title between 2010 and 2025.',
  a:['Leicester City|4|leicester','Leeds United|4|leeds','Burnley|3','Newcastle United|3|newcastle','Norwich City|3|norwich','Fulham|3','Wolverhampton Wanderers|2|wolves','Bournemouth|2|afc bournemouth','Cardiff City|2|cardiff','Reading|2','Queens Park Rangers|2|qpr']},
 {id:'champ-po',cat:'EFL',q:'Name a club that won the Championship play-off final between 2015 and 2025.',
  a:['Aston Villa|3|villa','Fulham|3','Brentford|3','Nottingham Forest|3|forest','Luton Town|3|luton','Southampton|3|saints','Sunderland|3','Huddersfield Town|2|huddersfield','Hull City|2|hull','Norwich City|2|norwich']},
 {id:'champ-2526',cat:'EFL',q:'Name one of the 24 clubs in the 2025/26 Championship.',
  a:['Leicester City|4|leicester','Southampton|4|saints','Ipswich Town|4|ipswich','Wrexham|4','Birmingham City|4|blues','Sheffield United|3|sheff utd,blades','Middlesbrough|3|boro','West Bromwich Albion|3|west brom,wba','Norwich City|3|norwich','Coventry City|3|coventry','Watford|3','Charlton Athletic|3|charlton','Sheffield Wednesday|2|sheff wed,wednesday','Derby County|2|derby','Stoke City|2|stoke','Swansea City|2|swansea','Hull City|2|hull','Millwall|2','Bristol City|2','Blackburn Rovers|2|blackburn','Preston North End|2|preston,pne','Queens Park Rangers|2|qpr','Portsmouth|2|pompey','Oxford United|1|oxford']},
 {id:'pl-2526',cat:'Premier League',q:'Name one of the 20 clubs in the 2025/26 Premier League.',
  a:['Arsenal|4','Liverpool|4','Manchester City|4|man city','Manchester United|4|man utd,man united','Chelsea|4','Tottenham Hotspur|4|spurs,tottenham','Newcastle United|4|newcastle','Aston Villa|3|villa','West Ham United|3|west ham','Everton|3','Leeds United|3|leeds','Sunderland|3','Burnley|3','Brighton & Hove Albion|2|brighton','Nottingham Forest|2|forest','Crystal Palace|2|palace','Wolverhampton Wanderers|2|wolves','Fulham|2','Bournemouth|2|afc bournemouth','Brentford|1']},
 {id:'pl-never-down',cat:'Premier League',q:'Name a club that has played in the Premier League but never been relegated from it (up to the end of 2024/25).',
  a:['Arsenal|4','Chelsea|4','Liverpool|4','Manchester United|4|man utd,man united','Everton|3','Tottenham Hotspur|3|spurs,tottenham','Brighton & Hove Albion|2|brighton','Brentford|1']},
 {id:'pl-gk-goals',cat:'Premier League',p:1,q:'Name a goalkeeper who scored a goal in the Premier League (up to 2025).',
  a:['Alisson Becker|4|alisson','Peter Schmeichel|3','Tim Howard|2','Asmir Begović|2|begovic','Paul Robinson|1','Brad Friedel|1']},
 {id:'grounds-park',cat:'Grounds',q:'Name a 2024/25 Premier League club whose home ground had “Park” in its name.',
  a:['Aston Villa|4|villa','Newcastle United|4|newcastle','Everton|3','Crystal Palace|3|palace']},
 {id:'grounds-sponsor',cat:'Grounds',q:'Name a 2024/25 Premier League club whose stadium was named after a sponsor.',
  a:['Arsenal|4','Manchester City|4|man city','Brighton & Hove Albion|3|brighton','Leicester City|3|leicester','Bournemouth|2|afc bournemouth','Brentford|1']},
 {id:'yorks-efl',cat:'EFL',q:'Name a Yorkshire club in the 2024/25 Championship, League One or League Two.',
  a:['Leeds United|4|leeds','Sheffield United|4|sheff utd,blades','Sheffield Wednesday|3|sheff wed,wednesday','Hull City|3|hull','Middlesbrough|3|boro','Huddersfield Town|3|huddersfield','Barnsley|3','Rotherham United|2|rotherham','Bradford City|2|bradford','Doncaster Rovers|2|doncaster','Harrogate Town|1|harrogate']},
 {id:'welsh-efl',cat:'EFL',q:'Name a Welsh club that has played in the Premier League or the EFL since 2000.',
  a:['Swansea City|4|swansea','Cardiff City|4|cardiff','Wrexham|3','Newport County|2|newport']},
 {id:'midlands-pl',cat:'Premier League',q:'Name a Midlands club that played in the 2024/25 Premier League.',
  a:['Aston Villa|4|villa','Wolverhampton Wanderers|3|wolves','Nottingham Forest|3|forest','Leicester City|3|leicester']},
 {id:'ne-pl',cat:'Premier League',q:'Name a club from the North East of England that has played in the Premier League.',
  a:['Newcastle United|4|newcastle','Sunderland|4','Middlesbrough|3|boro']},

 // People
 {id:'brit-ballon',cat:'Ballon d’Or',p:1,q:'Name a British player who won the Ballon d’Or.',
  a:['Michael Owen|4','Bobby Charlton|3','Kevin Keegan|3','George Best|3','Stanley Matthews|2','Denis Law|2']},
 {id:'world-record',cat:'Career path',p:1,q:'Name a player whose transfer set a new world-record fee between 2000 and 2017.',
  a:['Neymar|4','Cristiano Ronaldo|4|ronaldo,cr7','Gareth Bale|3','Paul Pogba|3','Zinedine Zidane|2','Luís Figo|2|figo','Kaká|1|kaka']}
);

PUTTS.push(
 // Grounds
 {d:1,q:'Which club plays at Old Trafford?',a:'Manchester United',w:['Manchester City','Leeds United','Bolton Wanderers']},
 {d:1,q:'Which club plays at the Etihad Stadium?',a:'Manchester City',w:['Manchester United','Arsenal','Aston Villa']},
 {d:1,q:'Which club plays at Stamford Bridge?',a:'Chelsea',w:['Fulham','Brentford','Crystal Palace']},
 {d:1,q:'Which club plays at Villa Park?',a:'Aston Villa',w:['Birmingham City','Wolves','West Brom']},
 {d:1,q:'Which club plays at St James’ Park in the Premier League?',a:'Newcastle United',w:['Sunderland','Middlesbrough','Leeds United']},
 {d:1,q:'Which club plays at Molineux?',a:'Wolves',w:['West Brom','Stoke City','Derby County']},
 {d:1,q:'Which London club plays at Selhurst Park?',a:'Crystal Palace',w:['Charlton Athletic','Millwall','Fulham']},
 {d:1,q:'Which Spanish club plays at the Camp Nou?',a:'Barcelona',w:['Real Madrid','Atlético Madrid','Valencia']},
 {d:1,q:'Which club plays at the Santiago Bernabéu?',a:'Real Madrid',w:['Barcelona','Atlético Madrid','Sevilla']},
 {d:1,q:'Which German club plays at the Allianz Arena?',a:'Bayern Munich',w:['Borussia Dortmund','RB Leipzig','Bayer Leverkusen']},
 {d:1,q:'Which Glasgow club plays at Ibrox?',a:'Rangers',w:['Celtic','Partick Thistle','Queen’s Park']},
 {d:2,q:'Which club plays at the City Ground?',a:'Nottingham Forest',w:['Notts County','Derby County','Leicester City']},
 {d:2,q:'Which club plays at Bramall Lane?',a:'Sheffield United',w:['Sheffield Wednesday','Barnsley','Rotherham United']},
 {d:2,q:'Which club plays at Hillsborough?',a:'Sheffield Wednesday',w:['Sheffield United','Huddersfield Town','Leeds United']},
 {d:2,q:'Which club plays at the Hawthorns?',a:'West Brom',w:['Wolves','Walsall','Birmingham City']},
 {d:2,q:'Which club plays at Carrow Road?',a:'Norwich City',w:['Ipswich Town','Colchester United','Cambridge United']},
 {d:2,q:'Which club plays at the Riverside Stadium?',a:'Middlesbrough',w:['Sunderland','Hartlepool United','Darlington']},
 {d:2,q:'Which club plays at Ewood Park?',a:'Blackburn Rovers',w:['Bolton Wanderers','Burnley','Preston North End']},
 {d:2,q:'Which club plays at Turf Moor?',a:'Burnley',w:['Blackburn Rovers','Accrington Stanley','Bury']},
 {d:2,q:'Which club plays at Portman Road?',a:'Ipswich Town',w:['Norwich City','Colchester United','Southend United']},
 {d:2,q:'Which club plays at Deepdale?',a:'Preston North End',w:['Wigan Athletic','Fleetwood Town','Morecambe']},
 {d:2,q:'Which club plays at Elland Road?',a:'Leeds United',w:['Bradford City','Huddersfield Town','Hull City']},
 {d:2,q:'Which club plays at Fratton Park?',a:'Portsmouth',w:['Southampton','Bournemouth','Reading']},
 {d:2,q:'Which club plays at Craven Cottage?',a:'Fulham',w:['Brentford','QPR','Chelsea']},
 {d:2,q:'Which club plays at Vicarage Road?',a:'Watford',w:['Luton Town','Stevenage','Barnet']},
 {d:2,q:'Which club plays at Kenilworth Road?',a:'Luton Town',w:['Watford','MK Dons','Northampton Town']},
 {d:2,q:'Which club plays at the Racecourse Ground?',a:'Wrexham',w:['Chester','Shrewsbury Town','Tranmere Rovers']},
 {d:2,q:'Which club plays at the Stadium of Light in England?',a:'Sunderland',w:['Newcastle United','Middlesbrough','Hartlepool United']},
 {d:2,q:'Which club plays at the Parc des Princes?',a:'Paris Saint-Germain',w:['Marseille','Lyon','Monaco']},
 {d:2,q:'Which Italian club shares the San Siro with AC Milan?',a:'Inter Milan',w:['Juventus','Lazio','Torino']},
 {d:3,q:'Which club plays at Ashton Gate?',a:'Bristol City',w:['Bristol Rovers','Cardiff City','Swindon Town']},
 {d:3,q:'Which club plays at the Den?',a:'Millwall',w:['Charlton Athletic','Leyton Orient','AFC Wimbledon']},
 {d:3,q:'Which club plays at Home Park?',a:'Plymouth Argyle',w:['Exeter City','Torquay United','Yeovil Town']},
 {d:3,q:'Which club plays at Tynecastle?',a:'Hearts',w:['Hibernian','Kilmarnock','St Mirren']},
 {d:3,q:'Which club plays at Easter Road?',a:'Hibernian',w:['Hearts','Motherwell','Livingston']},
 {d:3,q:'Which club plays at Pittodrie?',a:'Aberdeen',w:['Dundee United','St Johnstone','Ross County']},
 {d:3,q:'Which club plays at the Stade Vélodrome?',a:'Marseille',w:['Lyon','Nice','Lille']},
 {d:3,q:'Which club plays at the Estádio da Luz?',a:'Benfica',w:['Sporting CP','Porto','Braga']},
 {d:3,q:'Which club plays at the Johan Cruyff Arena?',a:'Ajax',w:['PSV Eindhoven','Feyenoord','AZ Alkmaar']},
 {d:3,q:'What is the name of Everton’s stadium that opened in 2025?',a:'Hill Dickinson Stadium',w:['Goodison Arena','Mersey Park','Royal Blue Stadium']},

 // Nicknames
 {d:1,q:'Which club is nicknamed the Hammers?',a:'West Ham United',w:['Millwall','Fulham','Charlton Athletic']},
 {d:1,q:'Which club is nicknamed the Saints?',a:'Southampton',w:['Portsmouth','Reading','Bournemouth']},
 {d:1,q:'Which club is nicknamed the Foxes?',a:'Leicester City',w:['Derby County','Nottingham Forest','Coventry City']},
 {d:1,q:'Which club is nicknamed the Black Cats?',a:'Sunderland',w:['Newcastle United','Hull City','Middlesbrough']},
 {d:1,q:'Which club is nicknamed the Canaries?',a:'Norwich City',w:['Ipswich Town','Watford','Oxford United']},
 {d:2,q:'Which club is nicknamed the Owls?',a:'Sheffield Wednesday',w:['Sheffield United','Barnsley','Doncaster Rovers']},
 {d:2,q:'Which club is nicknamed the Blades?',a:'Sheffield United',w:['Sheffield Wednesday','Rotherham United','Chesterfield']},
 {d:2,q:'Which club is nicknamed the Baggies?',a:'West Brom',w:['Wolves','Walsall','Stoke City']},
 {d:2,q:'Which club is nicknamed the Potters?',a:'Stoke City',w:['Port Vale','Crewe Alexandra','Derby County']},
 {d:2,q:'Which club is nicknamed the Tractor Boys?',a:'Ipswich Town',w:['Norwich City','Colchester United','Peterborough United']},
 {d:2,q:'Which club is nicknamed the Cottagers?',a:'Fulham',w:['Brentford','QPR','Wimbledon']},
 {d:2,q:'Which club is nicknamed the Hornets?',a:'Watford',w:['Luton Town','Brentford','Barnet']},
 {d:2,q:'Which club is nicknamed the Cherries?',a:'Bournemouth',w:['Southampton','Brighton','Exeter City']},
 {d:2,q:'Which club is nicknamed the Bees?',a:'Brentford',w:['Watford','Fulham','Crystal Palace']},
 {d:2,q:'Which club is nicknamed the Seagulls?',a:'Brighton & Hove Albion',w:['Southampton','Portsmouth','Plymouth Argyle']},
 {d:2,q:'Which club is nicknamed the Terriers?',a:'Huddersfield Town',w:['Bradford City','Halifax Town','Rochdale']},
 {d:2,q:'Which club is nicknamed the Rams?',a:'Derby County',w:['Nottingham Forest','Leicester City','Burton Albion']},
 {d:2,q:'Which club is nicknamed the Bluebirds?',a:'Cardiff City',w:['Swansea City','Newport County','Bristol City']},
 {d:2,q:'Which club is nicknamed the Hatters?',a:'Luton Town',w:['Watford','Northampton Town','MK Dons']},
 {d:3,q:'Which Italian club is nicknamed the Old Lady?',a:'Juventus',w:['AC Milan','Inter Milan','Roma']},

 // Big moments
 {d:1,q:'Which country won the 2010 World Cup?',a:'Spain',w:['Netherlands','Germany','Italy']},
 {d:1,q:'How many points does a team get for a win in the Premier League?',a:'3',w:['2','1','4']},
 {d:1,q:'Which country does Erling Haaland play for?',a:'Norway',w:['Denmark','Sweden','Iceland']},
 {d:1,q:'Who managed Manchester City to the 2022/23 treble?',a:'Pep Guardiola',w:['Mikel Arteta','Jürgen Klopp','Carlo Ancelotti']},
 {d:2,q:'Who won the 2015/16 Premier League?',a:'Leicester City',w:['Tottenham Hotspur','Arsenal','Manchester City']},
 {d:2,q:'In which season did Arsenal go unbeaten in the Premier League?',a:'2003/04',w:['2001/02','2004/05','1997/98']},
 {d:2,q:'Who scored Manchester City’s 93rd-minute title winner against QPR in 2012?',a:'Sergio Agüero',w:['Edin Džeko','Mario Balotelli','David Silva']},
 {d:2,q:'Which country won Euro 2004?',a:'Greece',w:['Portugal','Czech Republic','Netherlands']},
 {d:2,q:'Which country won the 2006 World Cup?',a:'Italy',w:['France','Germany','Portugal']},
 {d:2,q:'Which club came from 3–0 down to win the 2005 Champions League final?',a:'Liverpool',w:['AC Milan','Chelsea','Porto']},
 {d:2,q:'Who scored a hat-trick for Portugal against Spain at the 2018 World Cup?',a:'Cristiano Ronaldo',w:['Bernardo Silva','Gonçalo Guedes','Ricardo Quaresma']},
 {d:2,q:'Who was England manager at the 2018 World Cup?',a:'Gareth Southgate',w:['Roy Hodgson','Sam Allardyce','Fabio Capello']},
 {d:2,q:'Who scored England’s goal in the Euro 2020 final?',a:'Luke Shaw',w:['Harry Kane','Raheem Sterling','Harry Maguire']},
 {d:2,q:'Which country beat England in the Euro 2020 final?',a:'Italy',w:['Spain','Denmark','Germany']},
 {d:2,q:'Which country beat England in the Euro 2024 final?',a:'Spain',w:['France','Netherlands','Germany']},
 {d:2,q:'Who scored England’s late winner against the Netherlands in the Euro 2024 semi-final?',a:'Ollie Watkins',w:['Cole Palmer','Harry Kane','Ivan Toney']},
 {d:2,q:'Who scored England’s equaliser in the Euro 2024 final?',a:'Cole Palmer',w:['Harry Kane','Jude Bellingham','Bukayo Saka']},
 {d:3,q:'Who scored Spain’s winning goal in the Euro 2024 final?',a:'Mikel Oyarzabal',w:['Nico Williams','Lamine Yamal','Dani Olmo']},
 {d:2,q:'Who won the first Premier League title in 1992/93?',a:'Manchester United',w:['Aston Villa','Norwich City','Blackburn Rovers']},
 {d:2,q:'Who won the 1994/95 Premier League?',a:'Blackburn Rovers',w:['Manchester United','Newcastle United','Nottingham Forest']},
 {d:2,q:'Which club won the 2023 Champions League final in Istanbul?',a:'Manchester City',w:['Inter Milan','Real Madrid','Liverpool']},
 {d:3,q:'Who scored the only goal of the 2023 Champions League final?',a:'Rodri',w:['Phil Foden','Bernardo Silva','Kevin De Bruyne']},
 {d:2,q:'Who won the 2024 FA Cup final?',a:'Manchester United',w:['Manchester City','Coventry City','Chelsea']},
 {d:2,q:'Who won the 2025 FA Cup final?',a:'Crystal Palace',w:['Manchester City','Aston Villa','Nottingham Forest']},
 {d:2,q:'Who won the 2025 League Cup final?',a:'Newcastle United',w:['Liverpool','Arsenal','Tottenham Hotspur']},
 {d:2,q:'Who won the 2025 Europa League final?',a:'Tottenham Hotspur',w:['Manchester United','Athletic Club','Bodø/Glimt']},
 {d:2,q:'Who won the 2025 Champions League final?',a:'Paris Saint-Germain',w:['Inter Milan','Arsenal','Barcelona']},
 {d:2,q:'Which country won the 2023 Women’s World Cup?',a:'Spain',w:['England','Sweden','Australia']},
 {d:2,q:'Which country won the Women’s Euro 2025?',a:'England',w:['Spain','Germany','Italy']},
 {d:2,q:'Who scored England’s winner in the Women’s Euro 2022 final?',a:'Chloe Kelly',w:['Ella Toone','Alessia Russo','Beth Mead']},
 {d:2,q:'Who managed England to Women’s Euro titles in 2022 and 2025?',a:'Sarina Wiegman',w:['Phil Neville','Hope Powell','Mark Sampson']},
 {d:2,q:'Which club did Jürgen Klopp manage before Liverpool?',a:'Borussia Dortmund',w:['Mainz','Bayern Munich','Schalke']},
 {d:2,q:'Who succeeded Sir Alex Ferguson as Manchester United manager?',a:'David Moyes',w:['Louis van Gaal','José Mourinho','Ryan Giggs']},
 {d:2,q:'Which club did Pep Guardiola manage just before Manchester City?',a:'Bayern Munich',w:['Barcelona','Juventus','PSG']},
 {d:2,q:'Who won the 2022 men’s Ballon d’Or?',a:'Karim Benzema',w:['Sadio Mané','Kevin De Bruyne','Robert Lewandowski']},
 {d:2,q:'Who won the 2023 men’s Ballon d’Or?',a:'Lionel Messi',w:['Erling Haaland','Kylian Mbappé','Kevin De Bruyne']},
 {d:2,q:'Who won the 2024 men’s Ballon d’Or?',a:'Rodri',w:['Vinícius Júnior','Jude Bellingham','Dani Carvajal']},
 {d:2,q:'Which country won the 2024 Copa América?',a:'Argentina',w:['Colombia','Uruguay','Brazil']},
 {d:2,q:'Which country won the Africa Cup of Nations played in early 2024?',a:'Ivory Coast',w:['Nigeria','South Africa','DR Congo']},

 // Transfers
 {d:2,q:'Which club did Thierry Henry join Arsenal from in 1999?',a:'Juventus',w:['Monaco','Barcelona','Inter Milan']},
 {d:1,q:'Which club did Wayne Rooney leave to join Manchester United in 2004?',a:'Everton',w:['Leeds United','Newcastle United','Aston Villa']},
 {d:2,q:'Which club did Cristiano Ronaldo join Manchester United from in 2003?',a:'Sporting CP',w:['Benfica','Porto','Nacional']},
 {d:3,q:'Which club did Didier Drogba join Chelsea from in 2004?',a:'Marseille',w:['Guingamp','Le Mans','Lyon']},
 {d:3,q:'Which club did Robin van Persie join Arsenal from?',a:'Feyenoord',w:['Ajax','PSV Eindhoven','AZ Alkmaar']},
 {d:3,q:'Which club did N’Golo Kanté join Leicester City from?',a:'Caen',w:['Boulogne','Lille','Lorient']},
 {d:2,q:'Which club did Mohamed Salah join Liverpool from in 2017?',a:'Roma',w:['Chelsea','Fiorentina','Basel']},
 {d:2,q:'Which club did Virgil van Dijk join Liverpool from?',a:'Southampton',w:['Celtic','Groningen','Ajax']},
 {d:2,q:'Which club did Kevin De Bruyne join Manchester City from?',a:'Wolfsburg',w:['Chelsea','Werder Bremen','Genk']},
 {d:1,q:'Which club did Erling Haaland join Manchester City from?',a:'Borussia Dortmund',w:['Red Bull Salzburg','Molde','Bayern Munich']},
 {d:1,q:'Which club did Harry Kane join from Tottenham in 2023?',a:'Bayern Munich',w:['Real Madrid','Manchester United','PSG']},
 {d:2,q:'Which club did Jude Bellingham join Real Madrid from?',a:'Borussia Dortmund',w:['Birmingham City','Bayern Munich','RB Leipzig']},
 {d:2,q:'Which club did Declan Rice join Arsenal from?',a:'West Ham United',w:['Chelsea','Aston Villa','Everton']},
 {d:2,q:'Which club did Cole Palmer join Chelsea from?',a:'Manchester City',w:['Manchester United','Aston Villa','Leicester City']},
 {d:2,q:'Which Italian club did Kevin De Bruyne join in 2025?',a:'Napoli',w:['Inter Milan','AC Milan','Juventus']},

 // History and records
 {d:3,q:'Who scored the first ever Premier League goal, in August 1992?',a:'Brian Deane',w:['Mark Hughes','Alan Shearer','Les Ferdinand']},
 {d:3,q:'Who managed Blackburn Rovers to the 1994/95 Premier League title?',a:'Kenny Dalglish',w:['Ray Harford','Graeme Souness','Roy Hodgson']},
 {d:3,q:'Who scored the fastest goal in Premier League history, after 7.69 seconds?',a:'Shane Long',w:['Ledley King','Alan Shearer','Christian Eriksen']},
 {d:2,q:'Which Liverpool goalkeeper scored a headed winner at West Brom in 2021?',a:'Alisson Becker',w:['Adrián','Simon Mignolet','Caoimhín Kelleher']},
 {d:3,q:'In which year did Wimbledon’s “Crazy Gang” win the FA Cup?',a:'1988',w:['1987','1990','1991']},
 {d:3,q:'Which club won the first Women’s Super League title in 2011?',a:'Arsenal',w:['Chelsea','Liverpool','Birmingham City']},
 {d:2,q:'Which team did Greece beat in the Euro 2004 final?',a:'Portugal',w:['Czech Republic','France','Netherlands']},
 {d:1,q:'Which team did England beat in the 1966 World Cup final?',a:'West Germany',w:['Portugal','Argentina','Soviet Union']},
 {d:3,q:'Who managed Greece to victory at Euro 2004?',a:'Otto Rehhagel',w:['Fernando Santos','Guus Hiddink','Bert van Marwijk']},
 {d:2,q:'Who scored the winning penalty for Chelsea in the 2012 Champions League final?',a:'Didier Drogba',w:['Frank Lampard','Juan Mata','Ashley Cole']},
 {d:2,q:'Which club did Chelsea beat in the 2012 Champions League final?',a:'Bayern Munich',w:['Barcelona','Real Madrid','Borussia Dortmund']},
 {d:3,q:'Which English club won the European Cup Winners’ Cup in 1985?',a:'Everton',w:['Manchester United','Tottenham Hotspur','Liverpool']},
 {d:3,q:'Which Scottish club beat Real Madrid in the 1983 Cup Winners’ Cup final?',a:'Aberdeen',w:['Rangers','Celtic','Dundee United']},
 {d:2,q:'Which Scottish club won the European Cup in 1967?',a:'Celtic',w:['Rangers','Hearts','Aberdeen']},
 {d:3,q:'Which English club won the European Cup in 1982?',a:'Aston Villa',w:['Nottingham Forest','Liverpool','Leeds United']},
 {d:2,q:'Which club won back-to-back European Cups in 1979 and 1980?',a:'Nottingham Forest',w:['Liverpool','Aston Villa','Leeds United']},
 {d:2,q:'Which club won the 2008 Champions League final in Moscow?',a:'Manchester United',w:['Chelsea','Liverpool','Barcelona']},
 {d:3,q:'Who was the first manager from outside the British Isles to win the Premier League?',a:'Arsène Wenger',w:['Ruud Gullit','Gérard Houllier','José Mourinho']},
 {d:2,q:'Which club set the Premier League record of 100 points in a season?',a:'Manchester City',w:['Liverpool','Chelsea','Arsenal']},
 {d:3,q:'Who scored five goals in nine minutes for Bayern against Wolfsburg in 2015?',a:'Robert Lewandowski',w:['Thomas Müller','Arjen Robben','Mario Götze']},
 {d:3,q:'Who scored a record 91 goals in the calendar year 2012?',a:'Lionel Messi',w:['Cristiano Ronaldo','Radamel Falcao','Zlatan Ibrahimović']},
 {d:3,q:'Which country had won the most Copa América titles by the end of 2024?',a:'Argentina',w:['Uruguay','Brazil','Chile']},
 {d:3,q:'Which country has won the Africa Cup of Nations the most times?',a:'Egypt',w:['Cameroon','Ghana','Nigeria']},
 {d:2,q:'Who scored Chelsea’s winner in the 2021 Champions League final?',a:'Kai Havertz',w:['Mason Mount','Timo Werner','Christian Pulisic']},
 {d:3,q:'Who scored Liverpool’s first goal in the 2019 Champions League final?',a:'Mohamed Salah',w:['Divock Origi','Sadio Mané','Roberto Firmino']},
 {d:2,q:'Which club did Liverpool beat in the 2019 Champions League final?',a:'Tottenham Hotspur',w:['Ajax','Barcelona','Real Madrid']}
);

BANK.push(
 {id:'terry',cat:'Career path',q:'Name a club John Terry played for (loans count).',
  a:['Chelsea|4','Aston Villa|3|villa','Nottingham Forest|1|forest']},
 {id:'rio',cat:'Career path',q:'Name a club Rio Ferdinand played for (loans count).',
  a:['Manchester United|4|man utd,man united','Leeds United|3|leeds','West Ham United|3|west ham','Queens Park Rangers|2|qpr','Bournemouth|1|afc bournemouth']},
 {id:'carrick',cat:'Career path',q:'Name a club Michael Carrick played for (loans count).',
  a:['Manchester United|4|man utd,man united','Tottenham Hotspur|3|spurs,tottenham','West Ham United|3|west ham','Birmingham City|1|birmingham','Swindon Town|1|swindon']},
 {id:'ruud',cat:'Career path',q:'Name a club Ruud van Nistelrooy played for.',
  a:['Manchester United|4|man utd,man united','Real Madrid|3','PSV Eindhoven|3|psv','Hamburg|2|hamburger sv,hsv','Málaga|1|malaga','Heerenveen|1','Den Bosch|1|fc den bosch']},
 {id:'robben',cat:'Career path',q:'Name a club Arjen Robben played for.',
  a:['Bayern Munich|4|bayern','Chelsea|4','Real Madrid|3','PSV Eindhoven|2|psv','Groningen|1']},
 {id:'sneijder',cat:'Career path',q:'Name a club Wesley Sneijder played for.',
  a:['Inter Milan|4|inter','Real Madrid|3','Ajax|3','Galatasaray|2','Nice|1|ogc nice','Al-Gharafa|1|al gharafa']},
 {id:'figo',cat:'Career path',q:'Name a club Luís Figo played for.',
  a:['Real Madrid|4','Barcelona|4|barca','Inter Milan|2|inter','Sporting CP|2|sporting,sporting lisbon']},
 {id:'cech',cat:'Career path',q:'Name a club Petr Čech played for.',
  a:['Chelsea|4','Arsenal|3','Rennes|2','Sparta Prague|1|sparta praha,sparta','Chmel Blšany|1|chmel blsany,blsany']},
 {id:'degea',cat:'Career path',q:'Name a club David de Gea has played for (up to 2025).',
  a:['Manchester United|4|man utd,man united','Atlético Madrid|3|atletico madrid,atletico','Fiorentina|2']},
 {id:'hart',cat:'Career path',q:'Name a club Joe Hart played for (loans count).',
  a:['Manchester City|4|man city','Celtic|3','Tottenham Hotspur|2|spurs,tottenham','West Ham United|2|west ham','Burnley|2','Torino|2','Birmingham City|2|birmingham','Shrewsbury Town|1|shrewsbury','Blackpool|1|seasiders','Tranmere Rovers|1|tranmere']},
 {id:'andy-cole',cat:'Career path',q:'Name a club Andy Cole played for (loans count).',
  a:['Manchester United|4|man utd,man united','Newcastle United|4|newcastle','Blackburn Rovers|3|blackburn','Arsenal|2','Fulham|2','Manchester City|2|man city','Portsmouth|2|pompey','Sunderland|2','Bristol City|1','Birmingham City|1|birmingham','Burnley|1','Nottingham Forest|1|forest']},
 {id:'mbappe',cat:'Career path',q:'Name a club Kylian Mbappé has played for (up to 2025).',
  a:['Real Madrid|4','Paris Saint-Germain|4|psg,paris','Monaco|3']},
 {id:'griezmann',cat:'Career path',q:'Name a club Antoine Griezmann has played for (up to 2025).',
  a:['Atlético Madrid|4|atletico madrid,atletico','Barcelona|3|barca','Real Sociedad|2|sociedad']},
 {id:'cavani',cat:'Career path',q:'Name a club Edinson Cavani has played for (up to 2025).',
  a:['Paris Saint-Germain|4|psg,paris','Manchester United|4|man utd,man united','Napoli|3','Valencia|2','Boca Juniors|2|boca','Palermo|2','Danubio|1']},
 {id:'ozil',cat:'Career path',q:'Name a club Mesut Özil played for.',
  a:['Arsenal|4','Real Madrid|4','Werder Bremen|2|bremen','Schalke|2|schalke 04','Fenerbahçe|2|fenerbahce','İstanbul Başakşehir|1|istanbul basaksehir,basaksehir']},
 {id:'grealish',cat:'Career path',q:'Name a club Jack Grealish has played for (loans count, up to 2025).',
  a:['Manchester City|4|man city','Aston Villa|4|villa','Everton|3','Notts County|1']},
 {id:'rashford',cat:'Career path',q:'Name a club Marcus Rashford has played for (loans count, up to 2025).',
  a:['Manchester United|4|man utd,man united','Aston Villa|3|villa','Barcelona|3|barca']},
 {id:'walcott',cat:'Career path',q:'Name a club Theo Walcott played for.',
  a:['Arsenal|4','Southampton|3|saints','Everton|2']},

 {id:'emery',cat:'Dugout',q:'Name a club Unai Emery has managed (up to 2025).',
  a:['Arsenal|4','Aston Villa|4|villa','Sevilla|3','Paris Saint-Germain|3|psg,paris','Villarreal|3','Valencia|2','Spartak Moscow|1|spartak','Almería|1|almeria','Lorca Deportiva|1|lorca']},
 {id:'slot',cat:'Dugout',q:'Name a club Arne Slot has managed (up to 2025).',
  a:['Liverpool|4','Feyenoord|3','AZ Alkmaar|2|az','Cambuur|1|sc cambuur']},
 {id:'amorim',cat:'Dugout',q:'Name a club Rúben Amorim has managed at first-team level (up to 2025).',
  a:['Manchester United|4|man utd,man united','Sporting CP|3|sporting,sporting lisbon','Braga|2|sc braga','Casa Pia|1']},
 {id:'lampard-m',cat:'Dugout',q:'Name a club Frank Lampard has managed (up to 2025).',
  a:['Chelsea|4','Everton|3','Derby County|3|derby','Coventry City|2|coventry']},
 {id:'gerrard-m',cat:'Dugout',q:'Name a club Steven Gerrard has managed (up to 2025).',
  a:['Rangers|4','Aston Villa|3|villa','Al-Ettifaq|2|al ettifaq,ettifaq']},
 {id:'rooney-m',cat:'Dugout',q:'Name a club Wayne Rooney has managed (up to 2025).',
  a:['Derby County|3|derby','Birmingham City|3|birmingham','Plymouth Argyle|2|plymouth','DC United|2|d.c. united']},
 {id:'nuno',cat:'Dugout',q:'Name a club Nuno Espírito Santo has managed (up to 2025).',
  a:['Wolverhampton Wanderers|4|wolves','Tottenham Hotspur|3|spurs,tottenham','Nottingham Forest|3|forest','West Ham United|3|west ham','Porto|2','Valencia|2','Al-Ittihad|2|al ittihad,ittihad','Rio Ave|1']},
 {id:'marco-silva',cat:'Dugout',q:'Name a club Marco Silva has managed (up to 2025).',
  a:['Fulham|4','Everton|3','Watford|3','Hull City|2|hull','Sporting CP|2|sporting,sporting lisbon','Olympiacos|2|olympiakos','Estoril|1']},
 {id:'pulis',cat:'Dugout',q:'Name a club Tony Pulis has managed.',
  a:['Stoke City|4|stoke','Crystal Palace|3|palace','West Bromwich Albion|3|west brom,wba','Middlesbrough|2|boro','Sheffield Wednesday|2|sheff wed,wednesday','Portsmouth|2|pompey','Plymouth Argyle|1|plymouth','Bristol City|1','Gillingham|1','Bournemouth|1|afc bournemouth']},

 {id:'wc22-qf',cat:'Qatar 2022',q:'Name one of the eight quarter-finalists at the 2022 World Cup.',
  a:['Argentina|4','France|4','England|4','Brazil|4','Croatia|3','Morocco|3','Portugal|3','Netherlands|2|holland']},
 {id:'wc18-qf',cat:'World Cup',q:'Name one of the eight quarter-finalists at the 2018 World Cup.',
  a:['France|4','England|4','Croatia|3','Belgium|3','Brazil|3','Russia|2','Uruguay|2','Sweden|2']},
 {id:'euro24-qf',cat:'Euro 2024',q:'Name one of the eight quarter-finalists at Euro 2024.',
  a:['Spain|4','England|4','Germany|3','France|3','Portugal|3','Netherlands|2|holland','Switzerland|2','Turkey|1|turkiye']},
 {id:'euro16-qf',cat:'Euros',q:'Name one of the eight quarter-finalists at Euro 2016.',
  a:['Portugal|4','France|4','Wales|3','Germany|3','Italy|2','Belgium|2','Poland|2','Iceland|1']},
 {id:'wwc23-semis',cat:'Women’s game',q:'Name one of the four semi-finalists at the 2023 Women’s World Cup.',
  a:['England|4','Spain|4','Australia|3','Sweden|2']},
 {id:'weuro25-semis',cat:'Women’s game',q:'Name one of the four semi-finalists at Women’s Euro 2025.',
  a:['England|4','Spain|4','Germany|3','Italy|2']},

 {id:'pl-down-2425',cat:'Premier League',q:'Name a club relegated from the Premier League in 2023/24 or 2024/25.',
  a:['Southampton|4|saints','Leicester City|3|leicester','Ipswich Town|3|ipswich','Luton Town|3|luton','Burnley|2','Sheffield United|2|sheff utd,blades']},
 {id:'fa-finals-15',cat:'FA Cup',q:'Name a club that played in an FA Cup final between 2015 and 2025.',
  a:['Manchester City|4|man city','Manchester United|4|man utd,man united','Chelsea|4','Arsenal|4','Liverpool|3','Crystal Palace|3|palace','Leicester City|3|leicester','Aston Villa|2|villa','Watford|1']},
 {id:'ucl-semis-2425',cat:'Champions League',q:'Name one of the four Champions League semi-finalists in 2024/25.',
  a:['Arsenal|4','Paris Saint-Germain|4|psg,paris','Barcelona|3|barca','Inter Milan|3|inter']},
 {id:'ucl-semis-2324',cat:'Champions League',q:'Name one of the four Champions League semi-finalists in 2023/24.',
  a:['Real Madrid|4','Bayern Munich|4|bayern','Borussia Dortmund|3|dortmund,bvb','Paris Saint-Germain|3|psg,paris']},
 {id:'ucl-eng-2526',cat:'Champions League',q:'Name one of the six English clubs in the 2025/26 Champions League.',
  a:['Arsenal|4','Liverpool|4','Manchester City|4|man city','Chelsea|3','Newcastle United|3|newcastle','Tottenham Hotspur|2|spurs,tottenham']},
 {id:'african-boot',cat:'Golden Boot',p:1,q:'Name an African player who won or shared the Premier League Golden Boot (up to 2025).',
  a:['Mohamed Salah|4|mo salah','Didier Drogba|3','Sadio Mané|2|mane','Pierre-Emerick Aubameyang|2|aubameyang']}
);

// ---- Refresh 2026-11-10 ----
BANK.push(
 {id:'pl-2627',cat:'Premier League',q:'Name one of the 20 clubs in the 2026/27 Premier League.',
  a:['Arsenal|4','Liverpool|4','Manchester City|4|man city','Manchester United|4|man utd,man united','Chelsea|4','Tottenham Hotspur|4|spurs,tottenham','Newcastle United|4|newcastle','Aston Villa|3|villa','Everton|3','Leeds United|3|leeds','Sunderland|3','Brighton & Hove Albion|2|brighton','Nottingham Forest|2|forest','Crystal Palace|2|palace','Fulham|2','Bournemouth|2|afc bournemouth','Brentford|2','Ipswich Town|2|ipswich','Coventry City|1|coventry','Hull City|1|hull']},
 {id:'pl-down-2526',cat:'Premier League',q:'Name one of the three clubs relegated from the Premier League in 2025/26.',
  a:['West Ham United|3|west ham,hammers','Wolverhampton Wanderers|2|wolves','Burnley|2']},
 {id:'fa-cup-90s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1990 and 1999.',
  a:['Manchester United|4|man utd,man united','Arsenal|3','Liverpool|3','Chelsea|3','Tottenham Hotspur|2|spurs,tottenham','Everton|2']},
 {id:'lg-cup-90s',cat:'League Cup',q:'Name a club that won the League Cup between 1990 and 1999.',
  a:['Manchester United|3|man utd,man united','Liverpool|3','Arsenal|3','Aston Villa|3|villa','Chelsea|2','Tottenham Hotspur|2|spurs,tottenham','Leicester City|2|leicester','Nottingham Forest|2|forest','Sheffield Wednesday|1|sheff wed,wednesday']}
);
PUTTS.push(
 {d:1,q:'Which club is nicknamed the Villans?',a:'Aston Villa',w:['Birmingham City','Wolves','West Brom']},
 {d:1,q:'Which ground is nicknamed the Theatre of Dreams?',a:'Old Trafford',w:['Anfield','Villa Park','Highbury']},
 {d:2,q:'Who did West Ham appoint as head coach in November 2026, replacing Nuno Espírito Santo?',a:'Scott Parker',w:['Gary O’Neil','Steve Cooper','Kieran McKenna']},
 {d:2,q:'Who was the first player to score 100 Premier League goals?',a:'Alan Shearer',w:['Andy Cole','Ian Wright','Les Ferdinand']},
 {d:3,q:'Which club won the first League Cup, in 1961?',a:'Aston Villa',w:['Rotherham United','Norwich City','Birmingham City']},
 {d:3,q:'Which country won the first European Championship, in 1960?',a:'Soviet Union',w:['Yugoslavia','Spain','France']}
);

// ---- Refresh 2026-11-11 ----
BANK.push(
 {id:'ucl-90s',cat:'Champions League',q:'Name a club that won the European Cup or Champions League between 1990 and 1999.',
  a:['Manchester United|4|man utd,man united','Real Madrid|3|madrid','AC Milan|3|milan','Barcelona|3|barca','Juventus|3|juve','Ajax|2','Borussia Dortmund|2|dortmund,bvb','Marseille|2|om,olympique marseille','Red Star Belgrade|1|red star,crvena zvezda']},
 {id:'scot-lg-cup',cat:'Scotland',q:'Name a club that won the Scottish League Cup between 1999/2000 and 2026/27.',
  a:['Celtic|4','Rangers|4','Aberdeen|2|dons','Hibernian|2|hibs','St Johnstone|2|saints','Ross County|1|county','Livingston|1|livi','Kilmarnock|1|killie','St Mirren|1|buddies']},
 {id:'wc-home-win',cat:'World Cup',q:'Name a country that won the men’s World Cup on home soil (up to 2026).',
  a:['England|4','France|3','Argentina|3','Germany|2|west germany','Italy|2','Uruguay|2']}
);
PUTTS.push(
 {d:1,q:'Which club is nicknamed the Red Devils?',a:'Manchester United',w:['Liverpool','Arsenal','Nottingham Forest']},
 {d:1,q:'How many clubs play in the Premier League each season?',a:'20',w:['18','22','24']},
 {d:2,q:'Which club did Manchester United beat in the 1999 Champions League final?',a:'Bayern Munich',w:['Juventus','Barcelona','Valencia']},
 {d:2,q:'Which club won the 2016 Scottish League Cup, its first major trophy?',a:'Ross County',w:['Hibernian','Inverness Caledonian Thistle','St Johnstone']},
 {d:3,q:'Who scored Wimbledon’s winner in the 1988 FA Cup final?',a:'Lawrie Sanchez',w:['John Fashanu','Dennis Wise','Vinnie Jones']},
 {d:3,q:'Which club beat Marseille on penalties in the 1991 European Cup final?',a:'Red Star Belgrade',w:['Steaua Bucharest','Dynamo Kyiv','PSV Eindhoven']}
);

// ---- Refresh 2026-11-12 ----
BANK.push(
 {id:'fa-cup-80s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1980 and 1989.',
  a:['Liverpool|4','Manchester United|4|man utd,man united','Tottenham Hotspur|3|spurs,tottenham','Everton|3','West Ham United|2|west ham,hammers','Wimbledon|2|crazy gang','Coventry City|1|coventry']},
 {id:'lg-cup-80s',cat:'League Cup',q:'Name a club that won the League Cup between 1980 and 1989.',
  a:['Liverpool|4','Arsenal|3','Nottingham Forest|3|forest,nottm forest','Wolverhampton Wanderers|2|wolves','Norwich City|2|norwich','Luton Town|2|luton','Oxford United|1|oxford']},
 {id:'div1-70-92',cat:'EFL',q:'Name a club that won the English First Division title between 1969/70 and 1991/92.',
  a:['Liverpool|4','Arsenal|3','Everton|3','Leeds United|3|leeds','Nottingham Forest|2|forest,nottm forest','Derby County|2|derby','Aston Villa|2|villa']}
);
PUTTS.push(
 {d:1,q:'Which club won the most English league titles in the 1980s?',a:'Liverpool',w:['Everton','Arsenal','Manchester United']},
 {d:2,q:'Which club won the 1986 League Cup, its only major trophy?',a:'Oxford United',w:['Luton Town','Norwich City','Swindon Town']},
 {d:2,q:'Which club did Coventry City beat in the 1987 FA Cup final?',a:'Tottenham Hotspur',w:['Everton','Liverpool','Arsenal']},
 {d:2,q:'Who managed Nottingham Forest to the 1977/78 league title?',a:'Brian Clough',w:['Peter Taylor','Dave Mackay','Bob Paisley']},
 {d:3,q:'Which club won the First Division title in 1972 and 1975?',a:'Derby County',w:['Nottingham Forest','Leeds United','Ipswich Town']},
 {d:3,q:'Which club did Luton Town beat in the 1988 League Cup final?',a:'Arsenal',w:['Liverpool','Oxford United','Everton']}
);
BANK.push(
 {id:'fa-cup-70s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1970 and 1979.',
  a:['Arsenal|4|gunners','Liverpool|3','Manchester United|3|man utd,man united','Chelsea|3','West Ham United|2|west ham,hammers','Leeds United|2|leeds','Southampton|2|saints','Sunderland|2','Ipswich Town|1|ipswich']},
 {id:'lg-cup-70s',cat:'League Cup',q:'Name a club that won the League Cup between 1970 and 1979.',
  a:['Tottenham Hotspur|3|spurs,tottenham','Manchester City|3|man city','Aston Villa|3|villa','Nottingham Forest|3|forest,nottm forest','Wolverhampton Wanderers|2|wolves','Stoke City|1|stoke']},
 {id:'ucl-70s',cat:'Champions League',q:'Name a club that won the European Cup between 1970 and 1979.',
  a:['Bayern Munich|4|bayern,bayern munchen','Liverpool|4','Ajax|3|ajax amsterdam','Nottingham Forest|3|forest,nottm forest','Feyenoord|1']}
);
PUTTS.push(
 {d:2,q:'Which club won the European Cup in 1977, beating Borussia Mönchengladbach in Rome?',a:'Liverpool',w:['Nottingham Forest','Leeds United','Bayern Munich']},
 {d:2,q:'Which Dutch club won three European Cups in a row from 1971 to 1973?',a:'Ajax',w:['Feyenoord','PSV Eindhoven','Bayern Munich']},
 {d:2,q:'Which Second Division club beat Leeds United in the 1973 FA Cup final?',a:'Sunderland',w:['Fulham','Southampton','Bolton Wanderers']},
 {d:3,q:'Who scored Southampton’s winner against Manchester United in the 1976 FA Cup final?',a:'Bobby Stokes',w:['Mick Channon','Peter Osgood','Jim McCalliog']},
 {d:3,q:'Who managed Ipswich Town to FA Cup victory in 1978?',a:'Bobby Robson',w:['Alf Ramsey','Lawrie McMenemy','Dave Sexton']},
 {d:3,q:'Which club won the 1972 League Cup, still its only major trophy?',a:'Stoke City',w:['Norwich City','Coventry City','Queens Park Rangers']}
);
BANK.push(
 {id:'mufc-mgrs',cat:'Dugout',p:1,q:'Name a permanent Manchester United manager or head coach appointed between 2013 and November 2026.',
  a:['José Mourinho|4|mourinho,jose mourinho','Ole Gunnar Solskjær|4|solskjaer,ole,ole gunnar solskjaer','Erik ten Hag|3|ten hag','David Moyes|3|moyes','Rúben Amorim|3|amorim,ruben amorim','Louis van Gaal|2|van gaal,lvg','Michael Carrick|2|carrick','Mauricio Pochettino|2|pochettino,poch']},
 {id:'scot-cup-80s90s',cat:'Scotland',q:'Name a club that won the Scottish Cup between 1980 and 1999.',
  a:['Celtic|4','Rangers|4','Aberdeen|3|dons','Hearts|2|heart of midlothian','Dundee United|2|dundee utd','Motherwell|1','Kilmarnock|1|killie','St Mirren|1|saint mirren']},
 {id:'ucl-80s',cat:'Champions League',q:'Name a club that won the European Cup between 1980 and 1989.',
  a:['Liverpool|4','Nottingham Forest|3|forest,nottm forest','Aston Villa|3|villa','Juventus|3|juve','AC Milan|3|milan','Porto|2|fc porto','PSV Eindhoven|2|psv','Hamburg|1|hamburger sv,hsv','Steaua Bucharest|1|steaua,fcsb']}
);
PUTTS.push(
 {d:2,q:'Who did Manchester United appoint as head coach in November 2026, replacing Michael Carrick?',a:'Mauricio Pochettino',w:['Gareth Southgate','Thomas Frank','Xabi Alonso']},
 {d:3,q:'Which national team did Mauricio Pochettino leave to become Manchester United head coach in 2026?',a:'USA',w:['Mexico','Argentina','Canada']},
 {d:3,q:'Which club won its first Scottish Cup in 1991, beating Dundee United 4–3 after extra time?',a:'Motherwell',w:['Kilmarnock','St Mirren','Hearts']},
 {d:3,q:'Which Romanian club won the 1986 European Cup, beating Barcelona on penalties?',a:'Steaua Bucharest',w:['Dinamo Bucharest','Universitatea Craiova','Rapid Bucharest']},
 {d:2,q:'Which club beat Bayern Munich in the 1987 European Cup final?',a:'Porto',w:['Benfica','PSV Eindhoven','Juventus']},
 {d:3,q:'Who scored Aston Villa’s winner in the 1982 European Cup final?',a:'Peter Withe',w:['Gary Shaw','Tony Morley','Gordon Cowans']}
);

// ---- Refresh 2026-11-15 ----
BANK.push(
 {id:'fa-cup-60s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1960 and 1969.',
  a:['Tottenham Hotspur|4|spurs,tottenham','Manchester United|3|man utd,man united','Liverpool|3','Everton|3','West Ham United|2|west ham,hammers','Manchester City|2|man city','Wolverhampton Wanderers|1|wolves','West Bromwich Albion|1|west brom,wba']},
 {id:'ucl-60s',cat:'Champions League',q:'Name a club that won the European Cup between 1960 and 1969.',
  a:['Real Madrid|4|madrid','Manchester United|4|man utd,man united','Celtic|3','AC Milan|3|milan','Benfica|2','Inter Milan|2|inter,internazionale']},
 {id:'ballon-90s',cat:'Ballon d’Or',p:1,q:'Name a player who won the Ballon d’Or between 1990 and 1999.',
  a:['Ronaldo|4|r9,ronaldo nazario,brazilian ronaldo','Zinedine Zidane|4|zizou','Roberto Baggio|3|baggio','Marco van Basten|3|van basten','George Weah|3|weah','Rivaldo|2','Hristo Stoichkov|2|stoichkov','Lothar Matthäus|2|matthaus,matthaeus','Jean-Pierre Papin|1|papin,jpp','Matthias Sammer|1|sammer']}
);
PUTTS.push(
 {d:1,q:'Which country did 1993 Ballon d’Or winner Roberto Baggio play for?',a:'Italy',w:['Spain','Argentina','Brazil']},
 {d:1,q:'Which club became the first English winner of the European Cup, at Wembley in 1968?',a:'Manchester United',w:['Liverpool','Leeds United','Tottenham Hotspur']},
 {d:2,q:'Which Liberian striker won the 1995 Ballon d’Or?',a:'George Weah',w:['Roger Milla','Abédi Pelé','Jay-Jay Okocha']},
 {d:2,q:'Which club became the first British winner of a major European trophy, the 1963 Cup Winners’ Cup?',a:'Tottenham Hotspur',w:['Manchester United','West Ham United','Rangers']},
 {d:3,q:'Who scored West Brom’s extra-time winner in the 1968 FA Cup final?',a:'Jeff Astle',w:['Tony Brown','Bobby Hope','Clive Clark']},
 {d:3,q:'Who scored four goals for Real Madrid in the 1960 European Cup final?',a:'Ferenc Puskás',w:['Alfredo Di Stéfano','Francisco Gento','Luis del Sol']}
);

// ---- Refresh 2026-11-16 ----
BANK.push(
 {id:'lg-cup-60s',cat:'League Cup',q:'Name a club that won the League Cup between 1961 and 1969.',
  a:['Chelsea|4','Leeds United|3|leeds','Aston Villa|3|villa','Leicester City|2|leicester','Queens Park Rangers|2|qpr','Swindon Town|2|swindon','West Bromwich Albion|2|west brom,wba','Birmingham City|1|birmingham','Norwich City|1|norwich']},
 {id:'div1-47-69',cat:'EFL',q:'Name a club that won the English First Division title between 1946/47 and 1968/69.',
  a:['Manchester United|4|man utd,man united','Liverpool|4','Arsenal|4','Tottenham Hotspur|3|spurs,tottenham','Everton|3','Chelsea|3','Manchester City|3|man city','Leeds United|3|leeds','Wolverhampton Wanderers|2|wolves','Burnley|2','Portsmouth|1|pompey','Ipswich Town|1|ipswich']},
 {id:'scot-champs-60s70s',cat:'Scotland',q:'Name a club that won the Scottish top flight between 1959/60 and 1978/79.',
  a:['Celtic|4','Rangers|4','Hearts|2|heart of midlothian','Dundee|1','Kilmarnock|1|killie']}
);
PUTTS.push(
 {d:1,q:'Which club won the league and FA Cup Double in 1960/61, the first of the 20th century?',a:'Tottenham Hotspur',w:['Wolves','Burnley','Manchester United']},
 {d:2,q:'Which Third Division club won the 1967 League Cup, coming from 2–0 down to beat West Brom at Wembley?',a:'Queens Park Rangers',w:['Swindon Town','Fulham','Brentford']},
 {d:2,q:'Which Third Division club beat Arsenal 3–1 after extra time in the 1969 League Cup final?',a:'Swindon Town',w:['Queens Park Rangers','Bury','Walsall']},
 {d:2,q:'Which club won the English league title in 1961/62, its first top-flight season, under Alf Ramsey?',a:'Ipswich Town',w:['Burnley','Nottingham Forest','Norwich City']},
 {d:3,q:'Who managed Wolves to three league titles in the 1950s?',a:'Stan Cullis',w:['Bill Nicholson','Matt Busby','Bill Shankly']},
 {d:3,q:'Which club won its only Scottish league title in 1964/65, beating Hearts at Tynecastle on the final day?',a:'Kilmarnock',w:['Dundee','Dunfermline Athletic','Hibernian']}
);

// ---- Refresh 2026-11-17 ----
BANK.push(
 {id:'fa-cup-50s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1950 and 1959.',
  a:['Newcastle United|4|newcastle,toon','Arsenal|3','Blackpool|3|seasiders','Manchester City|3|man city','Aston Villa|2|villa','West Bromwich Albion|2|west brom,wba','Nottingham Forest|2|forest,nottm forest','Bolton Wanderers|1|bolton']},
 {id:'div1-20-39',cat:'EFL',q:'Name a club that won the English First Division title between 1919/20 and 1938/39.',
  a:['Arsenal|4','Liverpool|3','Everton|3','Manchester City|2|man city','Newcastle United|2|newcastle','Huddersfield Town|2|huddersfield','Sunderland|2','Sheffield Wednesday|2|sheff wed,wednesday','Burnley|1','West Bromwich Albion|1|west brom,wba']},
 {id:'wwc-finals',cat:'Women’s game',q:'Name a country that reached a Women’s World Cup final between 1991 and 2023.',
  a:['USA|4|united states,america','Germany|3','Spain|3','England|3|lionesses','Japan|2','Norway|2','Sweden|2','Brazil|2','Netherlands|2|holland','China|1']}
);
PUTTS.push(
 {d:1,q:'Which country won the first Women’s World Cup, in 1991?',a:'USA',w:['Norway','Germany','China']},
 {d:2,q:'Which club won the FA Cup three times in the 1950s, in 1951, 1952 and 1955?',a:'Newcastle United',w:['Arsenal','Manchester City','Bolton Wanderers']},
 {d:2,q:'Which club won three First Division titles in a row from 1923/24 to 1925/26?',a:'Huddersfield Town',w:['Arsenal','Sheffield Wednesday','Newcastle United']},
 {d:3,q:'Who managed Arsenal to league titles in 1930/31 and 1932/33 before his death in 1934?',a:'Herbert Chapman',w:['George Allison','Tom Whittaker','Bertie Mee']},
 {d:3,q:'Who scored a record 60 league goals for Everton in the 1927/28 First Division season?',a:'Dixie Dean',w:['Tommy Lawton','Hughie Gallacher','Jimmy Greaves']},
 {d:3,q:'Which Manchester City goalkeeper played on with a broken neck in the 1956 FA Cup final?',a:'Bert Trautmann',w:['Frank Swift','Joe Corrigan','Harry Dowd']}
);

// ---- Refresh 2026-11-18 ----
BANK.push(
 {id:'div1-1888-1915',cat:'EFL',q:'Name a club that won the English First Division title between 1888/89 and 1914/15.',
  a:['Aston Villa|3|villa','Sunderland|3','Liverpool|3','Everton|3','Manchester United|3|man utd,man united','Newcastle United|2|newcastle,toon','Preston North End|2|preston,pne','Blackburn Rovers|2|blackburn','Sheffield Wednesday|1|sheff wed,wednesday,the wednesday','Sheffield United|1|sheff utd,blades']},
 {id:'fa-cup-40s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1946 and 1949.',
  a:['Manchester United|4|man utd,man united','Wolverhampton Wanderers|3|wolves','Derby County|2|derby','Charlton Athletic|1|charlton']},
 {id:'scot-cup-60s70s',cat:'Scotland',q:'Name a club that won the Scottish Cup between 1960 and 1979.',
  a:['Celtic|4','Rangers|4','Aberdeen|2|dons','Dunfermline Athletic|1|dunfermline,the pars']},
 {id:'olympic-w',cat:'Olympics',q:'Name a country that won women’s Olympic football gold between 1996 and 2024.',
  a:['USA|4|united states,america','Germany|2','Canada|2','Norway|1']}
);
PUTTS.push(
 {d:2,q:'Which country ended Spain’s record 43-match unbeaten run with a 3–2 win in Madrid in November 2026?',a:'England',w:['France','Portugal','Germany']},
 {d:1,q:'Which country won women’s Olympic football gold at Paris 2024?',a:'USA',w:['Brazil','Spain','Germany']},
 {d:2,q:'Which club won the first post-war FA Cup final, in 1946, beating Charlton Athletic after extra time?',a:'Derby County',w:['Burnley','Wolves','Blackpool']},
 {d:3,q:'Which club won the first Football League title, unbeaten, in 1888/89?',a:'Preston North End',w:['Aston Villa','Everton','Blackburn Rovers']},
 {d:3,q:'Which club won the Scottish Cup in 1961 and 1968?',a:'Dunfermline Athletic',w:['Kilmarnock','Dundee','Motherwell']},
 {d:3,q:'Which country won women’s Olympic football gold at the Tokyo Games, held in 2021?',a:'Canada',w:['Sweden','USA','Australia']}
);
BANK.push(
 {id:'cwc-80s90s',cat:'Europe',q:'Name a club that won the European Cup Winners’ Cup between 1980 and 1999.',
  a:['Barcelona|4|barca','Manchester United|4|man utd,man united','Chelsea|4','Arsenal|4','Juventus|3|juve','Everton|3','Aberdeen|3|dons','Ajax|3','Lazio|3','Paris Saint-Germain|2|psg,paris','Parma|2','Valencia|2','Sampdoria|2','Dynamo Kyiv|2|dynamo kiev','Werder Bremen|2|bremen','Real Zaragoza|1|zaragoza','Mechelen|1|kv mechelen,malines','Dinamo Tbilisi|1']},
 {id:'uefa-cup-80s90s',cat:'Europa League',q:'Name a club that won the UEFA Cup between 1980 and 1999.',
  a:['Inter Milan|4|inter,internazionale','Juventus|4|juve','Tottenham Hotspur|3|spurs,tottenham','Real Madrid|3|madrid','Bayern Munich|3|bayern,bayern munchen','Ajax|3','Ipswich Town|2|ipswich','Parma|2','Napoli|2','Schalke|2|schalke 04','Bayer Leverkusen|2|leverkusen','Eintracht Frankfurt|1|frankfurt','IFK Göteborg|1|goteborg,gothenburg,ifk gothenburg','Anderlecht|1']},
 {id:'scot-lg-cup-70s90s',cat:'Scotland',q:'Name a club that won the Scottish League Cup between 1970/71 and 1998/99.',
  a:['Rangers|4','Celtic|4','Aberdeen|3|dons','Dundee United|2|dundee utd','Hibernian|2|hibs','Dundee|1','Partick Thistle|1|partick,the jags','Raith Rovers|1|raith']}
);
PUTTS.push(
 {d:2,q:'Which country beat the Netherlands 5–0 in the Nations League in November 2026 to top their group?',a:'Germany',w:['France','Belgium','Spain']},
 {d:2,q:'Who was Germany’s head coach when they beat the Netherlands 5–0 in November 2026?',a:'Jürgen Klopp',w:['Julian Nagelsmann','Xabi Alonso','Hansi Flick']},
 {d:1,q:'Who scored Norway’s added-time penalty to win 3–2 in Denmark and reach the Nations League quarter-finals in November 2026?',a:'Erling Haaland',w:['Martin Ødegaard','Alexander Sørloth','Antonio Nusa']},
 {d:2,q:'Which Swedish club won the UEFA Cup in 1982 and 1987?',a:'IFK Göteborg',w:['Malmö FF','AIK','Djurgården']},
 {d:3,q:'Which Belgian club beat Ajax in the 1988 Cup Winners’ Cup final?',a:'Mechelen',w:['Anderlecht','Club Brugge','Standard Liège']},
 {d:3,q:'Which First Division club beat Celtic on penalties to win the 1994/95 Scottish League Cup?',a:'Raith Rovers',w:['Airdrieonians','Falkirk','Dunfermline Athletic']}
);

// ---- Refresh 2026-11-20 ----
BANK.push(
 {id:'fa-cup-20s30s',cat:'FA Cup',q:'Name a club that won the FA Cup between 1920 and 1939.',
  a:['Arsenal|4|gunners','Newcastle United|3|newcastle,toon','Bolton Wanderers|3|bolton','Aston Villa|3|villa','Everton|3','Manchester City|3|man city','Tottenham Hotspur|3|spurs,tottenham','Sheffield United|2|sheff utd,blades','Huddersfield Town|2|huddersfield','Cardiff City|2|cardiff','Blackburn Rovers|2|blackburn','West Bromwich Albion|2|west brom,wba','Sheffield Wednesday|2|sheff wed,wednesday','Sunderland|2','Preston North End|2|preston,pne','Portsmouth|1|pompey']},
 {id:'cwc-60s70s',cat:'Europe',q:'Name a club that won the European Cup Winners’ Cup between 1961 and 1979.',
  a:['AC Milan|4|milan','Bayern Munich|4|bayern,bayern munchen','Barcelona|4|barca','Tottenham Hotspur|3|spurs,tottenham','West Ham United|3|west ham,hammers','Chelsea|3','Manchester City|3|man city','Rangers|3','Borussia Dortmund|3|dortmund,bvb','Atlético Madrid|3|atletico madrid,atletico','Fiorentina|2','Sporting CP|2|sporting,sporting lisbon','Anderlecht|2','Hamburg|2|hamburger sv,hsv','Dynamo Kyiv|2|dynamo kiev','Slovan Bratislava|1|slovan','Magdeburg|1|1 fc magdeburg,fc magdeburg']},
 {id:'scot-cup-40s50s',cat:'Scotland',q:'Name a club that won the Scottish Cup between 1947 and 1959.',
  a:['Rangers|4','Celtic|4','Aberdeen|3|dons','Hearts|2|heart of midlothian','Motherwell|2','Clyde|1','Falkirk|1|bairns','St Mirren|1|saint mirren,buddies']}
);
PUTTS.push(
 {d:1,q:'Which stadium hosted its first FA Cup final in 1923?',a:'Wembley',w:['Crystal Palace','Stamford Bridge','Old Trafford']},
 {d:2,q:'Which club won the 1923 FA Cup final, the first at Wembley, known as the “White Horse Final”?',a:'Bolton Wanderers',w:['West Ham United','Newcastle United','Aston Villa']},
 {d:2,q:'Which club won the FA Cup in 1927, the only time the trophy has been won by a club from outside England?',a:'Cardiff City',w:['Swansea City','Wrexham','Newport County']},
 {d:2,q:'Which Scottish club won the 1972 Cup Winners’ Cup, beating Dynamo Moscow in Barcelona?',a:'Rangers',w:['Celtic','Aberdeen','Hibernian']},
 {d:3,q:'Which Czechoslovak club beat Barcelona in the 1969 Cup Winners’ Cup final?',a:'Slovan Bratislava',w:['Sparta Prague','Dukla Prague','Spartak Trnava']},
 {d:3,q:'Which club won the Scottish Cup in both 1955 and 1958?',a:'Clyde',w:['Falkirk','Motherwell','Queen of the South']}
);

// ---- Refresh 2026-11-21 ----
BANK.push(
 {id:'fa-cup-1900-15',cat:'FA Cup',q:'Name a club that won the FA Cup between 1900 and 1915.',
  a:['Manchester United|4|man utd,man united','Tottenham Hotspur|4|spurs,tottenham','Aston Villa|3|villa','Newcastle United|3|newcastle,toon','Everton|3','Manchester City|3|man city','Sheffield United|2|sheff utd,blades','Sheffield Wednesday|2|sheff wed,wednesday','Wolverhampton Wanderers|2|wolves','Burnley|2','Bury|1','Bradford City|1|bradford','Barnsley|1']},
 {id:'scot-champs-40s50s',cat:'Scotland',q:'Name a club that won the Scottish top flight between 1946/47 and 1958/59.',
  a:['Rangers|4','Celtic|4','Hibernian|3|hibs','Aberdeen|2|dons','Hearts|2|heart of midlothian']},
 {id:'uefa-cup-70s',cat:'Europa League',q:'Name a club that won the UEFA Cup between 1972 and 1979.',
  a:['Liverpool|4','Tottenham Hotspur|3|spurs,tottenham','Juventus|3|juve','Feyenoord|2','Borussia Mönchengladbach|2|gladbach,monchengladbach,borussia monchengladbach','PSV Eindhoven|1|psv']}
);
PUTTS.push(
 {d:2,q:'Which club won the first UEFA Cup final, in 1972, beating Wolves over two legs?',a:'Tottenham Hotspur',w:['Leeds United','Liverpool','Arsenal']},
 {d:2,q:'Which Dutch club beat Tottenham in the 1974 UEFA Cup final?',a:'Feyenoord',w:['Ajax','PSV Eindhoven','Twente']},
 {d:3,q:'Which club won the FA Cup in 1911, still its only major trophy, beating Newcastle United in a replay?',a:'Bradford City',w:['Bradford Park Avenue','Bury','Barnsley']},
 {d:3,q:'Which Second Division club won the 1912 FA Cup, beating West Brom in a replay?',a:'Barnsley',w:['Bradford City','Bury','Burnley']},
 {d:2,q:'Which club, with its “Famous Five” forward line, won three Scottish league titles between 1947/48 and 1951/52?',a:'Hibernian',w:['Hearts','Aberdeen','Dundee']},
 {d:3,q:'Which club won its first Scottish league title in 1954/55?',a:'Aberdeen',w:['Dundee','Hearts','Kilmarnock']}
);

// ---- Refresh 2026-11-22 ----
BANK.push(
 {id:'fa-cup-1872-99',cat:'FA Cup',q:'Name a club that won the FA Cup between 1872 and 1899.',
  a:['Aston Villa|4|villa','Blackburn Rovers|4|blackburn','Wanderers|3|the wanderers','West Bromwich Albion|3|west brom,wba','Preston North End|3|preston,pne','Wolverhampton Wanderers|3|wolves','Nottingham Forest|3|forest,nottm forest','Sheffield Wednesday|3|sheff wed,wednesday,the wednesday','Sheffield United|3|sheff utd,blades','Notts County|2','Royal Engineers|2','Old Etonians|2','Blackburn Olympic|1','Oxford University|1','Clapham Rovers|1','Old Carthusians|1']},
 {id:'scot-champs-1891-1915',cat:'Scotland',q:'Name a club that won or shared the Scottish league title between 1890/91 and 1914/15.',
  a:['Celtic|4','Rangers|4','Hearts|3|heart of midlothian','Hibernian|2|hibs','Dumbarton|1','Third Lanark|1']},
 {id:'ballon-80s',cat:'Ballon d’Or',p:1,q:'Name a player who won the Ballon d’Or between 1980 and 1989.',
  a:['Michel Platini|4','Marco van Basten|4|van basten','Ruud Gullit|3','Karl-Heinz Rummenigge|3|rummenigge','Paolo Rossi|2','Igor Belanov|1']}
);
PUTTS.push(
 {d:1,q:'Which country hosted the 1966 World Cup?',a:'England',w:['West Germany','Mexico','Sweden']},
 {d:2,q:'Which French player won the Ballon d’Or three years in a row from 1983 to 1985?',a:'Michel Platini',w:['Jean-Pierre Papin','Alain Giresse','Jean Tigana']},
 {d:3,q:'Which Dynamo Kyiv forward won the 1986 Ballon d’Or?',a:'Igor Belanov',w:['Oleg Blokhin','Rinat Dasayev','Oleksandr Zavarov']},
 {d:2,q:'Which club won the FA Cup three years running from 1884 to 1886?',a:'Blackburn Rovers',w:['Wanderers','Aston Villa','West Bromwich Albion']},
 {d:3,q:'Which club won the 1883 FA Cup final, the first northern winner, beating Old Etonians after extra time?',a:'Blackburn Olympic',w:['Blackburn Rovers','Darwen','Preston North End']},
 {d:3,q:'Which Glasgow club won its only Scottish league title in 1903/04?',a:'Third Lanark',w:['Queen’s Park','Partick Thistle','Clyde']}
);

// ---- Refresh 2026-11-23 ----
BANK.push(
 {id:'ballon-70s',cat:'Ballon d’Or',p:1,q:'Name a player who won the Ballon d’Or between 1970 and 1979.',
  a:['Johan Cruyff|4|cruijff,johan cruijff','Franz Beckenbauer|4|der kaiser','Kevin Keegan|3','Gerd Müller|3|gerd muller','Oleg Blokhin|2','Allan Simonsen|1']},
 {id:'scot-cup-20s30s',cat:'Scotland',q:'Name a club that won the Scottish Cup between 1920 and 1939.',
  a:['Celtic|4','Rangers|4','Kilmarnock|2|killie','St Mirren|2|saint mirren,buddies','Partick Thistle|2|partick,jags','Clyde|1','East Fife|1','Morton|1|greenock morton','Airdrieonians|1|airdrie']},
 {id:'scot-lg-cup-46-70',cat:'Scotland',q:'Name a club that won the Scottish League Cup between 1946/47 and 1969/70.',
  a:['Rangers|4','Celtic|4','Hearts|3|heart of midlothian','Aberdeen|2|dons','Dundee|2','Motherwell|2','East Fife|1']}
);
PUTTS.push(
 {d:2,q:'Which Danish forward won the 1977 Ballon d’Or while at Borussia Mönchengladbach?',a:'Allan Simonsen',w:['Michael Laudrup','Preben Elkjær','Morten Olsen']},
 {d:3,q:'Which Dynamo Kyiv winger won the 1975 Ballon d’Or?',a:'Oleg Blokhin',w:['Igor Belanov','Leonid Buryak','Volodymyr Onyshchenko']},
 {d:2,q:'Kevin Keegan won the Ballon d’Or in 1978 and 1979 while playing for which club?',a:'Hamburg',w:['Liverpool','Southampton','Bayern Munich']},
 {d:3,q:'Which Second Division club won the 1938 Scottish Cup, beating Kilmarnock in a replay?',a:'East Fife',w:['Raith Rovers','Dunfermline Athletic','Cowdenbeath']},
 {d:2,q:'Which club did Celtic beat 7–1 in the 1957 Scottish League Cup final?',a:'Rangers',w:['Hearts','Hibernian','Aberdeen']},
 {d:3,q:'Which club won the Scottish League Cup three times between 1947/48 and 1953/54?',a:'East Fife',w:['Raith Rovers','Dundee','Motherwell']}
);

// ---- Refresh 2026-11-24 ----
BANK.push(
 {id:'ballon-56-69',cat:'Ballon d’Or',p:1,q:'Name a player who won the Ballon d’Or between 1956 and 1969.',
  a:['Alfredo Di Stéfano|4|di stefano','Eusébio|4|eusebio','Bobby Charlton|3','George Best|3','Stanley Matthews|3|stan matthews','Denis Law|3','Lev Yashin|3|yashin','Raymond Kopa|2|kopa','Gianni Rivera|2|rivera','Luis Suárez Miramontes|2|luis suarez,suarez miramontes','Omar Sívori|1|sivori,omar sivori','Josef Masopust|1|masopust','Flórián Albert|1|florian albert']},
 {id:'fairs-cup',cat:'Europe',q:'Name a club that won the Inter-Cities Fairs Cup (1958 to 1971).',
  a:['Barcelona|4|barca','Leeds United|4|leeds','Arsenal|3','Newcastle United|3|newcastle,toon','Valencia|3','Roma|2|as roma','Real Zaragoza|2|zaragoza','Ferencváros|1|ferencvaros','Dinamo Zagreb|1']},
 {id:'scot-champs-20s30s',cat:'Scotland',q:'Name a club that won the Scottish league title between 1919/20 and 1938/39.',
  a:['Rangers|4','Celtic|4','Motherwell|1']},
 {id:'euro-final-scorers',cat:'Euros',p:1,q:'Name a player who scored in a men’s Euros final from 1996 to 2024 (shoot-outs do not count).',
  a:['Fernando Torres|4|torres','Cole Palmer|3|palmer','Luke Shaw|3|shaw','Nico Williams|3','David Trezeguet|3|trezeguet','Angelos Charisteas|2|charisteas','David Silva|2','Jordi Alba|2|alba','Mikel Oyarzabal|2|oyarzabal','Leonardo Bonucci|2|bonucci','Éder|2|eder','Oliver Bierhoff|2|bierhoff','Juan Mata|1|mata','Sylvain Wiltord|1|wiltord','Marco Delvecchio|1|delvecchio','Patrik Berger|1|berger']},
 {id:'wfa-cup-2010s',cat:'Women’s game',q:'Name a club that won the Women’s FA Cup between 2010 and 2025.',
  a:['Chelsea|4','Arsenal|4','Manchester City|3|man city','Manchester United|3|man utd,man united','Birmingham City|1|birmingham','Everton|1']}
);
PUTTS.push(
 {d:1,q:'Which Portuguese club was Eusébio playing for when he won the 1965 Ballon d’Or?',a:'Benfica',w:['Porto','Sporting CP','Braga']},
 {d:2,q:'Which Soviet goalkeeper won the 1963 Ballon d’Or, still the only keeper to do so?',a:'Lev Yashin',w:['Rinat Dasayev','Gordon Banks','Dino Zoff']},
 {d:3,q:'Which Czechoslovak midfielder won the 1962 Ballon d’Or?',a:'Josef Masopust',w:['Ladislav Novák','Svatopluk Pluskal','Viliam Schrojf']},
 {d:2,q:'Which English club beat Újpest in the 1969 Inter-Cities Fairs Cup final?',a:'Newcastle United',w:['Leeds United','Arsenal','Sunderland']},
 {d:3,q:'Which club did Arsenal beat in the 1970 Fairs Cup final, after losing the first leg 3–1?',a:'Anderlecht',w:['Ajax','Ferencváros','Standard Liège']},
 {d:3,q:'Which club won the 1931/32 Scottish league title, the only champions other than Celtic or Rangers between the wars?',a:'Motherwell',w:['Hearts','Aberdeen','Kilmarnock']},
 {d:2,q:'Who scored the golden goal that won the Euro 2000 final for France?',a:'David Trezeguet',w:['Sylvain Wiltord','Thierry Henry','Robert Pirès']},
 {d:3,q:'Which Czech player scored a penalty in the Euro 96 final against Germany?',a:'Patrik Berger',w:['Pavel Nedvěd','Karel Poborský','Vladimír Šmicer']},
 {d:2,q:'Who headed Greece’s winning goal in the Euro 2004 final against Portugal?',a:'Angelos Charisteas',w:['Theodoros Zagorakis','Giorgos Karagounis','Zisis Vryzas']},
 {d:1,q:'Which club won the Women’s FA Cup for the first time in 2024, beating Tottenham 4–0 in the final?',a:'Manchester United',w:['Manchester City','Aston Villa','Liverpool']},
 {d:3,q:'Which club won the first Women’s FA Cup final played at Wembley, in 2015?',a:'Chelsea',w:['Arsenal','Notts County','Birmingham City']}
);

// ---- Refresh 2026-11-26 ----
BANK.push(
 {id:'ucl-mgrs',cat:'Champions League',p:1,q:'Name a manager who won the Champions League between 2000 and 2025.',
  a:['Carlo Ancelotti|4|ancelotti','Pep Guardiola|4|guardiola,pep','Zinedine Zidane|4|zidane,zizou','José Mourinho|3|mourinho,jose mourinho','Alex Ferguson|3|ferguson,fergie,sir alex','Jürgen Klopp|3|klopp,jurgen klopp','Luis Enrique|3|enrique','Rafael Benítez|3|benitez,rafa benitez,rafa','Vicente del Bosque|2|del bosque','Thomas Tuchel|2|tuchel','Frank Rijkaard|2|rijkaard','Roberto Di Matteo|2|di matteo,rdm','Hansi Flick|2|flick','Jupp Heynckes|2|heynckes','Ottmar Hitzfeld|1|hitzfeld']},
 {id:'tier2-92-09',cat:'EFL',q:'Name a club that won the second-tier title (First Division or Championship) between 1992/93 and 2008/09.',
  a:['Sunderland|4','Newcastle United|3|newcastle,toon','Manchester City|3|man city','Reading|3','Nottingham Forest|2|forest,nottm forest','Crystal Palace|2|palace','Middlesbrough|2|boro','Bolton Wanderers|2|bolton','Charlton Athletic|2|charlton','Fulham|2','Portsmouth|2|pompey','Norwich City|2|norwich','West Bromwich Albion|2|west brom,wba','Wolverhampton Wanderers|2|wolves']},
 {id:'wwc-hosts',cat:'Women’s game',q:'Name a country that hosted or co-hosted the Women’s World Cup between 1991 and 2023.',
  a:['USA|4|united states,america','France|3','Australia|3','Germany|3','Canada|3','New Zealand|2','China|2','Sweden|2']}
);
PUTTS.push(
 {d:1,q:'Which country co-hosted the 2023 Women’s World Cup with Australia?',a:'New Zealand',w:['Fiji','Japan','Papua New Guinea']},
 {d:2,q:'Who managed Liverpool to Champions League victory in 2005?',a:'Rafael Benítez',w:['Gérard Houllier','Kenny Dalglish','Roy Hodgson']},
 {d:2,q:'Who was Chelsea’s interim manager when they won the 2012 Champions League?',a:'Roberto Di Matteo',w:['André Villas-Boas','Rafael Benítez','Guus Hiddink']},
 {d:2,q:'Who managed Bayern Munich to the 2020 Champions League title?',a:'Hansi Flick',w:['Julian Nagelsmann','Jupp Heynckes','Niko Kovač']},
 {d:3,q:'How many points did Reading collect to win the 2005/06 Championship, a second-tier record?',a:'106',w:['100','102','105']},
 {d:3,q:'Who managed Sunderland to the 2006/07 Championship title in his first managerial job?',a:'Roy Keane',w:['Mick McCarthy','Peter Reid','Steve Bruce']}
);

// ---- Refresh 2026-11-27 ----
BANK.push(
 {id:'wc-final-scorers',cat:'World Cup',p:1,q:'Name a player who scored in a men’s World Cup final from 1990 to 2022 (shoot-outs and own goals do not count).',
  a:['Kylian Mbappé|4|mbappe','Lionel Messi|4|messi,leo messi','Zinedine Zidane|4|zidane,zizou','Andrés Iniesta|3|iniesta','Mario Götze|3|gotze,goetze','Ronaldo|3|r9,ronaldo nazario,brazilian ronaldo','Ángel Di María|3|di maria','Antoine Griezmann|3|griezmann','Paul Pogba|2|pogba','Marco Materazzi|2|materazzi','Emmanuel Petit|2|petit','Ivan Perišić|2|perisic','Mario Mandžukić|2|mandzukic','Andreas Brehme|1|brehme']},
 {id:'div2-71-92',cat:'EFL',q:'Name a club that won the old Second Division title between 1970/71 and 1991/92.',
  a:['Chelsea|4','Manchester United|4|man utd,man united','Leeds United|3|leeds','West Ham United|3|west ham,hammers','Leicester City|3|leicester','Sunderland|3','Norwich City|3|norwich','Crystal Palace|2|palace','Derby County|2|derby','Ipswich Town|2|ipswich','Middlesbrough|2|boro','Wolverhampton Wanderers|2|wolves','Burnley|2','Bolton Wanderers|2|bolton','Luton Town|2|luton','Queens Park Rangers|2|qpr','Millwall|1','Oldham Athletic|1|oldham','Oxford United|1|oxford']},
 {id:'fa-cup-mgrs',cat:'FA Cup',p:1,q:'Name a manager who won the FA Cup between 2000 and 2025.',
  a:['Arsène Wenger|4|wenger,arsene wenger','Pep Guardiola|4|guardiola,pep','Alex Ferguson|3|ferguson,fergie,sir alex','José Mourinho|3|mourinho,jose mourinho','Jürgen Klopp|3|klopp,jurgen klopp','Carlo Ancelotti|3|ancelotti','Mikel Arteta|3|arteta','Antonio Conte|3|conte','Rafael Benítez|3|benitez,rafa benitez,rafa','Harry Redknapp|3|redknapp,harry','Roberto Mancini|2|mancini','Louis van Gaal|2|van gaal,lvg','Erik ten Hag|2|ten hag','Brendan Rodgers|2|rodgers','Roberto Martínez|2|martinez,roberto martinez','Oliver Glasner|2|glasner','Guus Hiddink|2|hiddink','Roberto Di Matteo|2|di matteo,rdm','Gérard Houllier|1|houllier,gerard houllier','Gianluca Vialli|1|vialli']}
);
PUTTS.push(
 {d:1,q:'Who scored twice for France in the 1998 World Cup final against Brazil?',a:'Zinedine Zidane',w:['Thierry Henry','Youri Djorkaeff','David Trezeguet']},
 {d:2,q:'Who scored Spain’s extra-time winner in the 2010 World Cup final?',a:'Andrés Iniesta',w:['David Villa','Fernando Torres','Cesc Fàbregas']},
 {d:2,q:'Who scored the only goal of the 1990 World Cup final, a late penalty for West Germany?',a:'Andreas Brehme',w:['Lothar Matthäus','Rudi Völler','Jürgen Klinsmann']},
 {d:2,q:'Who managed Wigan Athletic to their 2013 FA Cup final win over Manchester City?',a:'Roberto Martínez',w:['Paul Jewell','Steve Bruce','Uwe Rösler']},
 {d:2,q:'Which club won the Second Division title in 1987/88 to reach the top flight for the first time?',a:'Millwall',w:['Charlton Athletic','Crystal Palace','Brentford']},
 {d:3,q:'Which club won the Second Division title in 1990/91, returning to the top flight after 68 years away?',a:'Oldham Athletic',w:['Sheffield Wednesday','West Ham United','Notts County']}
);
BANK.push(
 {id:'frank-m',cat:'Dugout',q:'Name a club Thomas Frank has managed as head coach (up to November 2026).',
  a:['Brentford|4|bees','Tottenham Hotspur|3|spurs,tottenham','Crystal Palace|2|palace','Brøndby|1|brondby,brondby if']},
 {id:'div2-47-70',cat:'EFL',q:'Name a club that won the old Second Division title between 1946/47 and 1969/70.',
  a:['Liverpool|4','Manchester City|4|man city','Tottenham Hotspur|4|spurs,tottenham','Leeds United|3|leeds','Newcastle United|3|newcastle,toon','West Ham United|3|west ham,hammers','Aston Villa|3|villa','Leicester City|3|leicester','Ipswich Town|2|ipswich','Sheffield Wednesday|2|sheff wed,wednesday','Derby County|2|derby','Birmingham City|2|birmingham','Stoke City|2|stoke','Fulham|2','Coventry City|2|coventry','Preston North End|2|preston','Sheffield United|1|sheff utd,blades','Huddersfield Town|1|huddersfield']},
 {id:'confed-cup',cat:'World Cup',q:'Name a country that won the Confederations Cup or King Fahd Cup between 1992 and 2017.',
  a:['Brazil|4','Germany|3','France|3','Argentina|2','Mexico|2','Denmark|1']}
);
PUTTS.push(
 {d:2,q:'Who did Crystal Palace appoint as manager in November 2026, replacing Pierre Sage?',a:'Thomas Frank',w:['Gary O’Neil','Graham Potter','Sean Dyche']},
 {d:2,q:'Who managed Brentford to promotion to the Premier League in 2021?',a:'Thomas Frank',w:['Dean Smith','Mark Warburton','Keith Andrews']},
 {d:1,q:'Which country won the 2017 Confederations Cup, beating Chile in the final?',a:'Germany',w:['Portugal','Mexico','Brazil']},
 {d:3,q:'Which country won the first King Fahd Cup in 1992, the forerunner of the Confederations Cup?',a:'Argentina',w:['Saudi Arabia','USA','Ivory Coast']},
 {d:2,q:'Which club won the Second Division title in 1961/62 under Bill Shankly?',a:'Liverpool',w:['Leyton Orient','Sunderland','Everton']},
 {d:3,q:'Which club won the Second Division in 1949/50 and the First Division title the very next season?',a:'Tottenham Hotspur',w:['Portsmouth','Wolverhampton Wanderers','Manchester United']}
);

// ---- Refresh 2026-11-29 ----
BANK.push(
 {id:'fa-cup-lower',cat:'FA Cup',q:'Name a club that won the FA Cup while playing outside the top flight, between 1900 and 2025.',
  a:['West Ham United|4|west ham,hammers','Sunderland|3','Southampton|3|saints','Tottenham Hotspur|2|spurs,tottenham','Wolverhampton Wanderers|2|wolves','West Bromwich Albion|2|west brom,wba','Barnsley|1']},
 {id:'pl-five',cat:'Premier League',p:1,q:'Name a player who scored five goals in a single Premier League match (up to the end of 2024/25).',
  a:['Sergio Agüero|4|aguero,kun aguero','Alan Shearer|3|shearer','Andy Cole|3|andrew cole,cole','Jermain Defoe|3|defoe','Dimitar Berbatov|2|berbatov']},
 {id:'scot-cup-1900-14',cat:'Scotland',q:'Name a club that won the Scottish Cup between 1900 and 1914.',
  a:['Celtic|4','Rangers|3','Hearts|3|heart of midlothian','Hibernian|2|hibs','Dundee|2','Falkirk|1|bairns','Third Lanark|1']}
);
PUTTS.push(
 {d:2,q:'Which club won the 2026 Copa Libertadores, beating Estudiantes in the final in Montevideo?',a:'Palmeiras',w:['Flamengo','Boca Juniors','River Plate']},
 {d:3,q:'Who scored the winning goal in the 2026 Copa Libertadores final?',a:'Ramón Sosa',w:['Jhon Arias','Vitor Roque','Raphael Veiga']},
 {d:2,q:'Which Portuguese coach led Palmeiras to Copa Libertadores titles in 2020, 2021 and 2026?',a:'Abel Ferreira',w:['Jorge Jesus','Vítor Pereira','Leonardo Jardim']},
 {d:3,q:'In which city was the 2026 Copa Libertadores final played?',a:'Montevideo',w:['Buenos Aires','Lima','Asunción']},
 {d:2,q:'Which Second Division club beat Arsenal in the 1980 FA Cup final?',a:'West Ham United',w:['Queens Park Rangers','Fulham','Leicester City']},
 {d:2,q:'Andy Cole scored five times in Manchester United’s 9–0 Premier League win over which club in 1995?',a:'Ipswich Town',w:['Southampton','Coventry City','Wimbledon']}
);

// ---- Refresh 2026-11-30 ----
BANK.push(
 {id:'lineker',cat:'Career path',q:'Name a club Gary Lineker played for.',
  a:['Leicester City|4|leicester','Tottenham Hotspur|3|spurs,tottenham','Barcelona|3|barca','Everton|2','Nagoya Grampus Eight|1|nagoya grampus,nagoya,grampus']},
 {id:'rush',cat:'Career path',q:'Name a club Ian Rush played for (loans count).',
  a:['Liverpool|4','Juventus|3|juve','Leeds United|2|leeds','Newcastle United|2|newcastle,toon','Chester City|2|chester','Wrexham|1','Sheffield United|1|sheff utd,blades','Sydney Olympic|1']},
 {id:'wc90-94-semis',cat:'World Cup',q:'Name a country that reached a men’s World Cup semi-final in 1990 or 1994.',
  a:['West Germany|4|germany','Argentina|4','Italy|4','England|4','Brazil|3','Sweden|2','Bulgaria|1']}
);
PUTTS.push(
 {d:1,q:'Which country won the 1994 World Cup, held in the USA?',a:'Brazil',w:['Italy','Germany','Argentina']},
 {d:2,q:'Which club did Gary Lineker join from Everton in 1986?',a:'Barcelona',w:['Real Madrid','Juventus','Tottenham Hotspur']},
 {d:2,q:'Which Italian club did Ian Rush join from Liverpool in 1987?',a:'Juventus',w:['AC Milan','Inter Milan','Napoli']},
 {d:2,q:'Who is Liverpool’s all-time record goalscorer, with 346 goals?',a:'Ian Rush',w:['Roger Hunt','Kenny Dalglish','Mohamed Salah']},
 {d:2,q:'Which country did England beat 3–2 after extra time in the 1990 World Cup quarter-finals?',a:'Cameroon',w:['Belgium','Republic of Ireland','Egypt']},
 {d:3,q:'Which country did Sweden beat 4–0 in the third-place play-off at the 1994 World Cup?',a:'Bulgaria',w:['Italy','Romania','Netherlands']}
);

// ---- Refresh 2026-12-01 ----
BANK.push(
 {id:'ian-wright',cat:'Career path',q:'Name a club Ian Wright played for in the English or Scottish leagues (loans count).',
  a:['Arsenal|4|gunners','Crystal Palace|3|palace','West Ham United|2|west ham,hammers','Celtic|2','Nottingham Forest|1|forest,nottm forest','Burnley|1']},
 {id:'fowler',cat:'Career path',q:'Name a club Robbie Fowler played for.',
  a:['Liverpool|4','Leeds United|3|leeds','Manchester City|3|man city','Blackburn Rovers|2|blackburn','Cardiff City|2|cardiff','Perth Glory|1|perth','North Queensland Fury|1|north queensland','Muangthong United|1|muangthong']},
 {id:'wc98-semis',cat:'World Cup',q:'Name one of the four semi-finalists at the 1998 World Cup.',
  a:['France|4','Brazil|4','Croatia|2','Netherlands|2|holland']}
);
PUTTS.push(
 {d:1,q:'Which country won the 1998 World Cup on home soil?',a:'France',w:['Brazil','Croatia','Italy']},
 {d:2,q:'Who won the Golden Boot at the 1998 World Cup?',a:'Davor Šuker',w:['Ronaldo','Gabriel Batistuta','Christian Vieri']},
 {d:2,q:'Which club did Ian Wright join Arsenal from in 1991?',a:'Crystal Palace',w:['West Ham United','Millwall','Charlton Athletic']},
 {d:2,q:'Which club did Robbie Fowler join from Liverpool in 2001?',a:'Leeds United',w:['Manchester City','Blackburn Rovers','Cardiff City']},
 {d:3,q:'Which country beat the Netherlands in the third-place play-off at the 1998 World Cup?',a:'Croatia',w:['Brazil','Italy','Germany']},
 {d:3,q:'Which defender scored both of France’s goals in their 1998 World Cup semi-final against Croatia?',a:'Lilian Thuram',w:['Laurent Blanc','Marcel Desailly','Bixente Lizarazu']}
);

// ---- Refresh 2026-12-02 ----
BANK.push(
 {id:'gazza',cat:'Career path',q:'Name a club Paul Gascoigne played for.',
  a:['Tottenham Hotspur|4|spurs,tottenham','Newcastle United|4|newcastle,toon','Rangers|3','Lazio|3','Middlesbrough|2|boro','Everton|2','Burnley|1','Gansu Tianma|1|gansu','Boston United|1|boston']},
 {id:'cantona',cat:'Career path',q:'Name a club Eric Cantona played for (loans count).',
  a:['Manchester United|4|man utd,man united','Leeds United|3|leeds','Marseille|3|om,olympique marseille','Auxerre|2','Montpellier|2','Bordeaux|2','Nîmes|1|nimes,nimes olympique','Martigues|1']},
 {id:'clough-m',cat:'Dugout',q:'Name a club Brian Clough managed.',
  a:['Nottingham Forest|4|forest,nottm forest','Derby County|3|derby','Leeds United|3|leeds','Brighton & Hove Albion|2|brighton','Hartlepools United|1|hartlepool,hartlepool united,hartlepools']},
 {id:'euro-semis-00-12',cat:'Euros',q:'Name a country that reached a men’s Euros semi-final between 2000 and 2012.',
  a:['Spain|4','Germany|4','Portugal|4','Italy|4','France|3','Netherlands|3|holland','Greece|2','Czech Republic|2|czechia','Turkey|1|turkiye','Russia|1']}
);
PUTTS.push(
 {d:1,q:'Which club did Eric Cantona join from Leeds United in 1992?',a:'Manchester United',w:['Liverpool','Arsenal','Sheffield Wednesday']},
 {d:2,q:'Which Italian club did Paul Gascoigne join from Tottenham in 1992?',a:'Lazio',w:['Roma','Juventus','Napoli']},
 {d:2,q:'Against which country did Paul Gascoigne score his famous Euro 96 goal at Wembley?',a:'Scotland',w:['Netherlands','Switzerland','Spain']},
 {d:2,q:'Which club did Brian Clough manage for just 44 days in 1974?',a:'Leeds United',w:['Brighton & Hove Albion','Derby County','Hartlepools United']},
 {d:3,q:'Which country beat the co-hosts the Netherlands on penalties in the Euro 2000 semi-final?',a:'Italy',w:['France','Portugal','Spain']},
 {d:3,q:'Which French club did Eric Cantona leave to join Leeds United in 1992?',a:'Nîmes',w:['Marseille','Montpellier','Auxerre']}
);

// ---- Refresh 2026-12-03 ----
BANK.push(
 {id:'bergkamp',cat:'Career path',q:'Name a club Dennis Bergkamp played for.',
  a:['Arsenal|4|gunners','Ajax|3','Inter Milan|2|inter,internazionale']},
 {id:'oneill-m',cat:'Dugout',q:'Name a club or country Martin O’Neill has managed (up to 2025).',
  a:['Celtic|4','Aston Villa|3|villa','Leicester City|3|leicester','Sunderland|3','Republic of Ireland|3|ireland,eire','Nottingham Forest|2|forest,nottm forest','Norwich City|2|norwich','Wycombe Wanderers|2|wycombe','Grantham Town|1|grantham','Shepshed Charterhouse|1|shepshed']},
 {id:'u21-euro',cat:'Euros',q:'Name a country that won the men’s European Under-21 Championship between 2000 and 2025.',
  a:['England|4','Germany|3','Spain|3','Italy|2','Netherlands|2|holland','Sweden|1','Czech Republic|1|czechia']}
);
PUTTS.push(
 {d:1,q:'Which Arsenal forward was nicknamed the “Non-Flying Dutchman” because of his fear of flying?',a:'Dennis Bergkamp',w:['Marc Overmars','Robin van Persie','Glenn Helder']},
 {d:2,q:'Which club did Dennis Bergkamp join Arsenal from in 1995?',a:'Inter Milan',w:['Ajax','Juventus','AC Milan']},
 {d:3,q:'At which World Cup did Dennis Bergkamp score his famous last-minute winner against Argentina?',a:'1998',w:['1994','1990','2002']},
 {d:2,q:'Martin O’Neill led which club to League Cup wins in 1997 and 2000?',a:'Leicester City',w:['Aston Villa','Norwich City','Celtic']},
 {d:3,q:'Which club did Martin O’Neill take into the Football League for the first time in 1993?',a:'Wycombe Wanderers',w:['Barnet','Kidderminster Harriers','Stevenage']},
 {d:2,q:'Which country beat Germany after extra time in the 2025 European Under-21 Championship final?',a:'England',w:['Spain','Netherlands','France']}
);

// ---- Refresh 2026-12-04 ----
BANK.push(
 {id:'sheringham',cat:'Career path',q:'Name a club Teddy Sheringham played for between 1984 and 2008 (loans count).',
  a:['Tottenham Hotspur|4|spurs,tottenham','Manchester United|4|man utd,man united','West Ham United|3|west ham,hammers','Millwall|3','Nottingham Forest|2|forest,nottm forest','Portsmouth|2|pompey','Colchester United|1|colchester','Aldershot|1','Djurgården|1|djurgarden,djurgardens if']},
 {id:'robson-m',cat:'Dugout',q:'Name a club or country Sir Bobby Robson managed.',
  a:['England|4','Newcastle United|4|newcastle,toon','Ipswich Town|3|ipswich','Barcelona|3|barca','PSV Eindhoven|2|psv','Porto|2|fc porto','Sporting CP|2|sporting,sporting lisbon','Fulham|2','Vancouver Royals|1|vancouver,vancouver royal canadians']},
 {id:'uwcl',cat:'Women’s game',q:'Name a club that won the UEFA Women’s Cup or Women’s Champions League between 2002 and 2026.',
  a:['Lyon|4|olympique lyonnais,ol,ol lyonnes','Barcelona|4|barca','Arsenal|3','Wolfsburg|2|vfl wolfsburg','Eintracht Frankfurt|2|frankfurt,ffc frankfurt,1 ffc frankfurt','Turbine Potsdam|1|potsdam','Umeå IK|1|umea,umea ik','Duisburg|1|fcr duisburg']}
);
PUTTS.push(
 {d:1,q:'Which club did Teddy Sheringham join from Tottenham in 1997?',a:'Manchester United',w:['Arsenal','Liverpool','West Ham United']},
 {d:2,q:'Sheringham equalised in the 1999 Champions League final; who scored Manchester United’s winner?',a:'Ole Gunnar Solskjær',w:['Dwight Yorke','Andy Cole','Ryan Giggs']},
 {d:2,q:'In which year did Bobby Robson lead England to a World Cup semi-final?',a:'1990',w:['1986','1982','1998']},
 {d:3,q:'Which Dutch club did Bobby Robson manage after leaving the England job in 1990?',a:'PSV Eindhoven',w:['Ajax','Feyenoord','Twente']},
 {d:2,q:'Which club beat Barcelona in the 2025 Women’s Champions League final?',a:'Arsenal',w:['Chelsea','Lyon','Wolfsburg']},
 {d:3,q:'Which French club had won the Women’s Champions League a record eight times by 2025?',a:'Lyon',w:['Paris Saint-Germain','Montpellier','Juvisy']}
);
BANK.push(
 {id:'vieira',cat:'Career path',q:'Name a club Patrick Vieira played for at senior level.',
  a:['Arsenal|4|gunners','Juventus|2|juve','Inter Milan|2|inter','Manchester City|2|man city','AC Milan|1|milan','Cannes|1|as cannes']},
 {id:'zola',cat:'Career path',q:'Name a club Gianfranco Zola played for at senior level.',
  a:['Chelsea|4','Napoli|2','Parma|2','Cagliari|1','Torres|1','Nuorese|1']},
 {id:'hughes-m',cat:'Dugout',q:'Name a club or country Mark Hughes managed (up to mid-2025).',
  a:['Manchester City|3|man city','Blackburn Rovers|3|blackburn','Stoke City|3|stoke','Wales|3','Fulham|2','Southampton|2|saints','Queens Park Rangers|2|qpr','Bradford City|1|bradford']}
);
PUTTS.push(
 {d:1,q:'Which club did Gianfranco Zola play for in the Premier League?',a:'Chelsea',w:['Arsenal','West Ham United','Tottenham Hotspur']},
 {d:3,q:'With which club did Gianfranco Zola win the UEFA Cup in 1995?',a:'Parma',w:['Napoli','Juventus','Lazio']},
 {d:2,q:'Which French club did Patrick Vieira leave to join AC Milan in 1995?',a:'Cannes',w:['Monaco','Marseille','Nantes']},
 {d:2,q:'In which year did Patrick Vieira leave Arsenal for Juventus?',a:'2005',w:['2003','2004','2006']},
 {d:2,q:'Which club did Mark Hughes manage after leaving the Wales job in 2004?',a:'Blackburn Rovers',w:['Fulham','Manchester City','Stoke City']},
 {d:3,q:'Which club did Mark Hughes manage from 2013 until January 2018?',a:'Stoke City',w:['Queens Park Rangers','Southampton','Fulham']}
);

// ---- Refresh 2026-12-06 ----
BANK.push(
 {id:'hasselbaink',cat:'Career path',q:'Name a club Jimmy Floyd Hasselbaink played for at senior level.',
  a:['Chelsea|4','Leeds United|3|leeds','Middlesbrough|3|boro','Atlético Madrid|2|atletico madrid,atletico','Charlton Athletic|2|charlton','Cardiff City|2|cardiff','Boavista|1','Campomaiorense|1','AZ|1|az alkmaar','Telstar|1','Neerlandia|1']},
 {id:'dalglish-m',cat:'Dugout',q:'Name a club Kenny Dalglish managed (caretaker spells count).',
  a:['Liverpool|4','Blackburn Rovers|3|blackburn','Newcastle United|3|newcastle,toon','Celtic|2']},
 {id:'euro-semis-84-96',cat:'Euros',q:'Name a country that reached a men’s Euros semi-final between 1984 and 1996.',
  a:['Germany|4|west germany','England|4','France|3','Netherlands|3|holland','Italy|3','Denmark|3','Spain|2','Portugal|2','Czech Republic|2|czechia','Sweden|2','Soviet Union|1|ussr']}
);
PUTTS.push(
 {d:1,q:'Which club did Kenny Dalglish join from Celtic in 1977?',a:'Liverpool',w:['Manchester United','Arsenal','Everton']},
 {d:2,q:'Which Spanish club did Jimmy Floyd Hasselbaink join from Leeds United in 1999?',a:'Atlético Madrid',w:['Real Madrid','Valencia','Deportivo La Coruña']},
 {d:2,q:'Which country won Euro 92 after being called up as a late replacement for Yugoslavia?',a:'Denmark',w:['Sweden','Netherlands','Germany']},
 {d:2,q:'Marco van Basten scored his famous volley in the Euro 88 final against which country?',a:'Soviet Union',w:['West Germany','Italy','Republic of Ireland']},
 {d:3,q:'Who scored the golden goal that won the Euro 96 final for Germany?',a:'Oliver Bierhoff',w:['Jürgen Klinsmann','Andreas Möller','Matthias Sammer']},
 {d:3,q:'Kenny Dalglish was Celtic’s caretaker when they won the 2000 Scottish League Cup final against which club?',a:'Aberdeen',w:['Rangers','Hearts','Dundee United']}
);

// ---- Refresh 2026-12-07 ----
BANK.push(
 {id:'yorke',cat:'Career path',q:'Name a club Dwight Yorke played for between 1989 and 2009.',
  a:['Manchester United|4|man utd,man united','Aston Villa|3|villa','Blackburn Rovers|2|blackburn','Birmingham City|2|birmingham','Sunderland|2','Sydney FC|1|sydney']},
 {id:'shankly-m',cat:'Dugout',q:'Name a club Bill Shankly managed.',
  a:['Liverpool|4','Huddersfield Town|2|huddersfield','Carlisle United|2|carlisle','Grimsby Town|1|grimsby','Workington|1|workington afc']},
 {id:'wc82-86-semis',cat:'World Cup',q:'Name a country that reached a men’s World Cup semi-final in 1982 or 1986.',
  a:['West Germany|4|germany','Argentina|4','Italy|3','France|3','Belgium|2','Poland|1']}
);
PUTTS.push(
 {d:1,q:'Which club did Bill Shankly manage from 1959 to 1974?',a:'Liverpool',w:['Everton','Huddersfield Town','Leeds United']},
 {d:2,q:'Which club did Dwight Yorke join Manchester United from in 1998?',a:'Aston Villa',w:['Blackburn Rovers','Birmingham City','Sunderland']},
 {d:2,q:'Which country did Dwight Yorke captain at the 2006 World Cup?',a:'Trinidad and Tobago',w:['Jamaica','Barbados','Haiti']},
 {d:3,q:'Which club did Bill Shankly manage immediately before Liverpool?',a:'Huddersfield Town',w:['Grimsby Town','Carlisle United','Workington']},
 {d:2,q:'Who scored a hat-trick as Italy beat Brazil 3–2 at the 1982 World Cup?',a:'Paolo Rossi',w:['Alessandro Altobelli','Marco Tardelli','Bruno Conti']},
 {d:3,q:'Which country beat France in the first World Cup penalty shoot-out, in the 1982 semi-final?',a:'West Germany',w:['Italy','Poland','Spain']}
);

// ---- Refresh 2026-12-08 ----
BANK.push(
 {id:'hughes-p',cat:'Career path',q:'Name a club Mark Hughes played for (loans count).',
  a:['Manchester United|4|man utd,man united','Chelsea|3','Barcelona|3|barca','Bayern Munich|2|bayern,bayern munchen','Southampton|2|saints','Blackburn Rovers|2|blackburn','Everton|1']},
 {id:'taylor-m',cat:'Dugout',q:'Name a club or country Graham Taylor managed.',
  a:['England|4','Watford|4|hornets','Aston Villa|3|villa','Wolverhampton Wanderers|2|wolves','Lincoln City|1|lincoln']},
 {id:'wc54-70-semis',cat:'World Cup',q:'Name a country that reached a men’s World Cup semi-final between 1954 and 1970.',
  a:['West Germany|4|germany','Brazil|4','England|4','Italy|3','Uruguay|3','Portugal|3','Hungary|2','Sweden|2','France|2','Soviet Union|2|ussr','Chile|2','Czechoslovakia|1','Yugoslavia|1','Austria|1']}
);
PUTTS.push(
 {d:1,q:'Which club did Mark Hughes join from Manchester United in 1986?',a:'Barcelona',w:['Real Madrid','Juventus','Bayern Munich']},
 {d:3,q:'Mark Hughes scored both goals as Manchester United won the 1991 Cup Winners’ Cup final against which club?',a:'Barcelona',w:['Juventus','Legia Warsaw','Montpellier']},
 {d:2,q:'Which club did Graham Taylor take from the Fourth Division to runners-up in the First Division in 1983?',a:'Watford',w:['Wimbledon','Swansea City','Luton Town']},
 {d:3,q:'Which club did Graham Taylor manage before joining Watford in 1977?',a:'Lincoln City',w:['Grimsby Town','Scunthorpe United','Doncaster Rovers']},
 {d:2,q:'Which country did Brazil beat in the 1958 World Cup final?',a:'Sweden',w:['France','West Germany','Hungary']},
 {d:3,q:'Who scored a record 13 goals at a single World Cup, in 1958?',a:'Just Fontaine',w:['Pelé','Sándor Kocsis','Gerd Müller']}
);

// ---- Refresh 2026-12-09 ----
BANK.push(
 {id:'beardsley',cat:'Career path',q:'Name a club Peter Beardsley played for (loans count).',
  a:['Newcastle United|4|newcastle,toon','Liverpool|4','Everton|3','Bolton Wanderers|2|bolton','Carlisle United|2|carlisle','Fulham|2','Manchester City|2|man city','Manchester United|1|man utd,man united','Hartlepool United|1|hartlepool','Vancouver Whitecaps|1|vancouver,whitecaps','Melbourne Knights|1|melbourne']},
 {id:'graham-m',cat:'Dugout',q:'Name a club George Graham managed.',
  a:['Arsenal|4|gunners','Tottenham Hotspur|3|spurs,tottenham','Leeds United|3|leeds','Millwall|2']},
 {id:'wc30-38-semis',cat:'World Cup',q:'Name a country that reached a men’s World Cup semi-final between 1930 and 1938.',
  a:['Italy|4','Uruguay|3','Argentina|3','Brazil|3','Germany|3','USA|2|united states,america','Hungary|2','Sweden|2','Czechoslovakia|2','Austria|2','Yugoslavia|1']},
 {id:'euro-semis-60-76',cat:'Euros',q:'Name a country that reached a men’s Euros semi-final between 1960 and 1976.',
  a:['West Germany|4|germany','Italy|4','Spain|3','England|3','Soviet Union|3|ussr','Netherlands|3|holland','Yugoslavia|2','Czechoslovakia|2','Hungary|2','Belgium|2','France|2','Denmark|1']}
);
PUTTS.push(
 {d:2,q:'Who managed Arsenal to the 1988/89 league title, clinched in the last minute at Anfield?',a:'George Graham',w:['Terry Neill','Don Howe','Bertie Mee']},
 {d:3,q:'George Graham’s Tottenham beat which club in the 1999 League Cup final?',a:'Leicester City',w:['Leeds United','Sunderland','Chelsea']},
 {d:2,q:'Which club did Peter Beardsley join from Newcastle in 1987 for a British record fee?',a:'Liverpool',w:['Everton','Manchester United','Arsenal']},
 {d:2,q:'Which country won the 1934 World Cup on home soil?',a:'Italy',w:['Czechoslovakia','Germany','Austria']},
 {d:3,q:'Which country did Italy beat 4–2 in the 1938 World Cup final?',a:'Hungary',w:['Brazil','Sweden','Czechoslovakia']},
 {d:2,q:'Which country won the 1964 European Championship on home soil, beating the Soviet Union in the final?',a:'Spain',w:['Hungary','Denmark','Italy']}
);

// ---- Refresh 2026-12-10 ----
BANK.push(
 {id:'roy-keane',cat:'Career path',q:'Name a club Roy Keane played for at senior level.',
  a:['Manchester United|4|man utd,man united','Nottingham Forest|3|forest,nottm forest','Celtic|3','Cobh Ramblers|1|cobh']},
 {id:'revie-m',cat:'Dugout',q:'Name a club or country Don Revie managed.',
  a:['Leeds United|4|leeds','England|4','United Arab Emirates|2|uae','Al-Nasr|1|al nasr,al nasr dubai','Al-Ahly|1|al ahly']},
 {id:'wc-boot-30-82',cat:'World Cup',p:1,q:'Name a player who was top or joint-top scorer at a men’s World Cup from 1930 to 1982 (FIFA’s official figures).',
  a:['Eusébio|4|eusebio','Gerd Müller|4|gerd muller,muller','Just Fontaine|3|fontaine','Paolo Rossi|3|rossi','Mario Kempes|3|kempes','Garrincha|3','Grzegorz Lato|2|lato','Sándor Kocsis|2|sandor kocsis,kocsis','Leônidas|2|leonidas','Vavá|2|vava','Guillermo Stábile|1|stabile,guillermo stabile','Oldřich Nejedlý|1|oldrich nejedly,nejedly','Ademir|1|ademir de menezes','Leonel Sánchez|1|leonel sanchez','Flórián Albert|1|florian albert','Valentin Ivanov|1|ivanov','Dražan Jerković|1|drazan jerkovic,jerkovic']}
);
PUTTS.push(
 {d:2,q:'Which club did Roy Keane join Manchester United from in 1993?',a:'Nottingham Forest',w:['Cobh Ramblers','Blackburn Rovers','Celtic']},
 {d:2,q:'Which club did Roy Keane join in December 2005 after leaving Manchester United?',a:'Celtic',w:['Rangers','Real Madrid','Sunderland']},
 {d:2,q:'Which club did Don Revie lead to its first top-flight title, in 1968/69?',a:'Leeds United',w:['Derby County','Everton','Manchester City']},
 {d:3,q:'Which national team did Don Revie leave the England job to manage in 1977?',a:'United Arab Emirates',w:['Saudi Arabia','Kuwait','Qatar']},
 {d:2,q:'Who won the Golden Boot at the 1970 World Cup?',a:'Gerd Müller',w:['Pelé','Jairzinho','Teófilo Cubillas']},
 {d:3,q:'Which Polish winger won the Golden Boot at the 1974 World Cup?',a:'Grzegorz Lato',w:['Kazimierz Deyna','Andrzej Szarmach','Zbigniew Boniek']}
);

// ---- Refresh 2026-12-11 ----
BANK.push(
 {id:'mcmanaman',cat:'Career path',q:'Name a club Steve McManaman played for at senior level.',
  a:['Liverpool|4','Real Madrid|3|madrid','Manchester City|2|man city']},
 {id:'ramsey-m',cat:'Dugout',q:'Name a club or country Alf Ramsey managed in English football (caretaker spells count).',
  a:['England|4|three lions','Ipswich Town|3|ipswich','Birmingham City|1|birmingham']},
 {id:'wc-third-74-22',cat:'World Cup',q:'Name a country that finished third at a men’s World Cup between 1974 and 2022.',
  a:['Germany|4','Croatia|3','Netherlands|3|holland','Belgium|3','Brazil|3','Italy|2','France|2','Poland|2','Sweden|2','Turkey|1|turkiye']}
);
PUTTS.push(
 {d:1,q:'Who managed England to victory at the 1966 World Cup?',a:'Alf Ramsey',w:['Walter Winterbottom','Don Revie','Joe Mercer']},
 {d:3,q:'Which club did Alf Ramsey manage in 1977/78, his last job in English club football?',a:'Birmingham City',w:['Aston Villa','Coventry City','Derby County']},
 {d:1,q:'Which club did Steve McManaman join from Liverpool on a free transfer in 1999?',a:'Real Madrid',w:['Barcelona','Juventus','Lazio']},
 {d:2,q:'Steve McManaman scored a volley in the 2000 Champions League final against which club?',a:'Valencia',w:['Bayern Munich','Manchester United','Barcelona']},
 {d:2,q:'Which country did Belgium beat 2–0 in the third-place play-off at the 2018 World Cup?',a:'England',w:['France','Croatia','Russia']},
 {d:3,q:'Hakan Şükür scored after 11 seconds for which country in the 2002 World Cup third-place play-off?',a:'Turkey',w:['Senegal','USA','Spain']}
);

// ---- Refresh 2026-12-12 ----
BANK.push(
 {id:'ferdinand-pl',cat:'Career path',q:'Name a club Les Ferdinand played for in the Premier League.',
  a:['Newcastle United|4|newcastle,toon','Tottenham Hotspur|4|spurs,tottenham','Queens Park Rangers|3|qpr','West Ham United|2|west ham,hammers','Leicester City|2|leicester','Bolton Wanderers|1|bolton']},
 {id:'royle-m',cat:'Dugout',q:'Name a club Joe Royle managed (caretaker spells count).',
  a:['Everton|4|toffees','Manchester City|3|man city','Oldham Athletic|3|oldham','Ipswich Town|2|ipswich']},
 {id:'efl-trophy',cat:'EFL',q:'Name a club that won the Football League Trophy (EFL Trophy) final between 2010 and 2025.',
  a:['Sunderland|3','Portsmouth|3|pompey','Southampton|3|saints','Bolton Wanderers|3|bolton','Peterborough United|3|posh,peterborough','Coventry City|2|coventry','Bristol City|2','Barnsley|2','Lincoln City|2|lincoln','Rotherham United|2|rotherham','Salford City|2|salford','Carlisle United|1|carlisle','Chesterfield|1','Crewe Alexandra|1|crewe']}
);
PUTTS.push(
 {d:1,q:'Which club won the 2016/17 Premier League in Antonio Conte’s first season?',a:'Chelsea',w:['Tottenham Hotspur','Manchester City','Liverpool']},
 {d:2,q:'Which club did Les Ferdinand join from Queens Park Rangers in 1995?',a:'Newcastle United',w:['Tottenham Hotspur','Liverpool','Blackburn Rovers']},
 {d:2,q:'Joe Royle managed which club to victory over Manchester United in the 1995 FA Cup final?',a:'Everton',w:['Liverpool','Blackburn Rovers','Crystal Palace']},
 {d:2,q:'Who managed Oldham Athletic to the 1990 League Cup final and into the first Premier League season?',a:'Joe Royle',w:['Howard Kendall','Lou Macari','Graham Taylor']},
 {d:3,q:'Which club won the delayed 2020 EFL Trophy final in March 2021, beating Portsmouth on penalties?',a:'Salford City',w:['Sunderland','Tranmere Rovers','Rotherham United']},
 {d:3,q:'Peterborough United retained the EFL Trophy in 2025 by beating which club in the final?',a:'Birmingham City',w:['Wrexham','Blackpool','Bolton Wanderers']}
);

// ---- Refresh 2026-12-13 ----
BANK.push(
 {id:'klinsmann',cat:'Career path',q:'Name a European club Jürgen Klinsmann played for at senior level.',
  a:['Tottenham Hotspur|4|spurs,tottenham','Bayern Munich|3|bayern,bayern munchen','Inter Milan|3|inter,internazionale','VfB Stuttgart|3|stuttgart','Monaco|2|as monaco','Sampdoria|2','Stuttgarter Kickers|1|kickers']},
 {id:'kendall-m',cat:'Dugout',q:'Name a club Howard Kendall managed (player-manager spells count).',
  a:['Everton|4|toffees','Manchester City|3|man city','Blackburn Rovers|2|blackburn','Athletic Bilbao|2|athletic club,bilbao','Sheffield United|2|sheff utd,blades','Notts County|1|notts','Xanthi|1|skoda xanthi','Ethnikos Piraeus|1|ethnikos']},
 {id:'super-cup',cat:'Europe',q:'Name a club that won the UEFA Super Cup between 2000 and 2025.',
  a:['Real Madrid|4|madrid','Barcelona|4|barca','Liverpool|3','Chelsea|3','Bayern Munich|3|bayern,bayern munchen','Atlético Madrid|3|atletico','Manchester City|3|man city','AC Milan|2|milan','Sevilla|2','Paris Saint-Germain|2|psg,paris','Valencia|2','Galatasaray|1|gala','Zenit Saint Petersburg|1|zenit']}
);
PUTTS.push(
 {d:1,q:'Which club did Howard Kendall lead to the First Division title in 1984/85 and 1986/87?',a:'Everton',w:['Liverpool','Manchester United','Arsenal']},
 {d:2,q:'Jürgen Klinsmann joined Tottenham Hotspur in 1994 from which club?',a:'Monaco',w:['Inter Milan','Bayern Munich','VfB Stuttgart']},
 {d:2,q:'Which national team did Jürgen Klinsmann coach at the 2014 World Cup?',a:'USA',w:['Germany','Switzerland','Australia']},
 {d:2,q:'Which club beat Tottenham Hotspur on penalties to win the 2025 UEFA Super Cup?',a:'Paris Saint-Germain',w:['Real Madrid','Liverpool','Barcelona']},
 {d:3,q:'Everton beat which club in the 1985 European Cup Winners’ Cup final?',a:'Rapid Vienna',w:['Bayern Munich','Ajax','Dynamo Kyiv']},
 {d:3,q:'Galatasaray won the 2000 UEFA Super Cup with a golden goal against which club?',a:'Real Madrid',w:['Arsenal','Barcelona','Deportivo La Coruña']}
);

// ---- Refresh 2026-12-14 ----
BANK.push(
 {id:'l1-champs',cat:'EFL',q:'Name a club that won the League One title between 2004/05 and 2024/25.',
  a:['Wigan Athletic|4|wigan','Birmingham City|3|birmingham,blues','Portsmouth|3|pompey','Sheffield United|3|sheff utd,blades','Wolverhampton Wanderers|3|wolves','Leicester City|3|leicester','Norwich City|3|norwich','Luton Town|3|luton','Coventry City|2|coventry','Brighton & Hove Albion|2|brighton','Swansea City|2|swansea','Hull City|2|hull','Charlton Athletic|2|charlton','Plymouth Argyle|2|plymouth','Bristol City|2','Doncaster Rovers|1|doncaster','Scunthorpe United|1|scunthorpe','Southend United|1|southend']},
 {id:'scot-title-mgrs',cat:'Scotland',p:1,q:'Name a manager who won the Scottish top-flight title between 1999/2000 and 2024/25.',
  a:['Brendan Rodgers|4','Ange Postecoglou|3|ange','Martin O’Neill|3|martin oneill','Gordon Strachan|3','Neil Lennon|3','Walter Smith|3','Steven Gerrard|3','Alex McLeish|2|big eck','Ronny Deila|2','Dick Advocaat|1']},
 {id:'eng-gk-50',cat:'Three Lions',p:1,q:'Name a goalkeeper who won 50 or more caps for England’s men (up to mid-2025).',
  a:['Peter Shilton|4','Jordan Pickford|4','David Seaman|3','Joe Hart|3','Gordon Banks|3','Ray Clemence|2','David James|2']}
);
PUTTS.push(
 {d:1,q:'Who won BBC Sports Personality of the Year in 2026?',a:'Harry Kane',w:['Rory McIlroy','Luke Littler','Amy Hunt']},
 {d:2,q:'Harry Kane became England’s most-capped man in 2026, passing whose record of 125 caps?',a:'Peter Shilton',w:['Wayne Rooney','David Beckham','Bobby Moore']},
 {d:2,q:'Which club won League One in 2024/25 with a record 111 points?',a:'Birmingham City',w:['Wrexham','Stockport County','Charlton Athletic']},
 {d:2,q:'Which goalkeeper won BBC Sports Personality of the Year in 2023?',a:'Mary Earps',w:['Jordan Pickford','Hannah Hampton','Aaron Ramsdale']},
 {d:3,q:'Before Harry Kane in 2026, who was the last male footballer to win BBC Sports Personality of the Year?',a:'Ryan Giggs',w:['David Beckham','Wayne Rooney','Michael Owen']},
 {d:3,q:'Which Dutch manager led Rangers to the 1999/2000 Scottish title?',a:'Dick Advocaat',w:['Guus Hiddink','Ronald Koeman','Louis van Gaal']}
);

// ---- Refresh 2026-12-15 ----
BANK.push(
 {id:'desailly',cat:'Career path',q:'Name a club Marcel Desailly played for at senior level.',
  a:['Chelsea|4','AC Milan|3|milan','Marseille|3|om,olympique marseille','Nantes|2|fc nantes','Al-Gharafa|1|al gharafa','Qatar SC|1|qatar sports club']},
 {id:'l2-champs',cat:'EFL',q:'Name a club that won the League Two title between 2004/05 and 2024/25.',
  a:['Portsmouth|3|pompey','Brentford|3|bees','Lincoln City|3|lincoln','MK Dons|2|milton keynes dons','Leyton Orient|2|orient','Stockport County|2|stockport','Doncaster Rovers|2|doncaster','Swindon Town|2|swindon','Chesterfield|2','Burton Albion|2|burton','Northampton Town|2|northampton,cobblers','Accrington Stanley|2|accrington','Notts County|2','Forest Green Rovers|2|forest green,fgr','Yeovil Town|1|yeovil','Carlisle United|1|carlisle','Walsall|1','Gillingham|1|gills','Cheltenham Town|1|cheltenham']},
 {id:'scot-champ-tier2',cat:'Scotland',q:'Name a club that won the Scottish Championship (second tier) between 2013/14 and 2024/25.',
  a:['Rangers|4','Hearts|3|heart of midlothian','Hibernian|3|hibs','Dundee United|3|dundee utd,arabs','Dundee|2|dark blues','Kilmarnock|2|killie','St Mirren|2|saint mirren,buddies','Ross County|2|county','Falkirk|2|bairns']}
);
PUTTS.push(
 {d:1,q:'Which club did Marcel Desailly join from AC Milan in 1998?',a:'Chelsea',w:['Arsenal','Liverpool','Manchester United']},
 {d:2,q:'Marcel Desailly won the Champions League with Marseille in 1993 and with which club in 1994?',a:'AC Milan',w:['Juventus','Barcelona','Monaco']},
 {d:2,q:'Which Lancashire club won League Two in 2017/18?',a:'Accrington Stanley',w:['Morecambe','Fleetwood Town','Bury']},
 {d:2,q:'Which Gloucestershire club, known for its all-vegan menu, won League Two in 2021/22?',a:'Forest Green Rovers',w:['Cheltenham Town','Bristol Rovers','Exeter City']},
 {d:3,q:'Which club won the first Scottish Championship title, in 2013/14?',a:'Dundee',w:['Hamilton Academical','Falkirk','Queen of the South']},
 {d:3,q:'Which club won the League Two title in 2008/09?',a:'Brentford',w:['Exeter City','Wycombe Wanderers','Bury']}
);

// ---- Refresh 2026-12-16 ----
BANK.push(
 {id:'greaves',cat:'Career path',q:'Name a club Jimmy Greaves played for in the Football League or Serie A.',
  a:['Tottenham Hotspur|4|spurs,tottenham','Chelsea|3','West Ham United|3|west ham,hammers','AC Milan|2|milan']},
 {id:'strachan-m',cat:'Dugout',q:'Name a club or country Gordon Strachan managed.',
  a:['Celtic|4','Scotland|3','Southampton|3|saints','Middlesbrough|2|boro','Coventry City|2|coventry']},
 {id:'scot-lg-cup-finalists',cat:'Scotland',q:'Name a club that played in a Scottish League Cup final between 2015/16 and 2026/27.',
  a:['Celtic|4','Rangers|4','Hibernian|3|hibs','Aberdeen|3|dons','St Mirren|2|saint mirren,buddies','Motherwell|2','St Johnstone|2|saints','Livingston|2|livi','Ross County|1|county']}
);
PUTTS.push(
 {d:2,q:'Which club beat 10-man Hibernian 3–1 in the Scottish League Cup final in December 2026?',a:'Rangers',w:['Celtic','Hearts','Aberdeen']},
 {d:2,q:'Which club beat Celtic in the Scottish League Cup final in December 2025?',a:'St Mirren',w:['Hearts','Aberdeen','Motherwell']},
 {d:3,q:'Which South African club beat Palmeiras on penalties in December 2026 to reach the FIFA Intercontinental Cup final?',a:'Mamelodi Sundowns',w:['Orlando Pirates','Kaizer Chiefs','SuperSport United']},
 {d:2,q:'Which Italian club did Jimmy Greaves play for in 1961 before joining Tottenham?',a:'AC Milan',w:['Juventus','Inter Milan','Roma']},
 {d:3,q:'Who is the all-time leading scorer in English top-flight football, with 357 goals?',a:'Jimmy Greaves',w:['Steve Bloomer','Dixie Dean','Alan Shearer']},
 {d:2,q:'Gordon Strachan managed which club to the 2003 FA Cup final?',a:'Southampton',w:['Coventry City','Middlesbrough','Celtic']}
);

// ---- Refresh 2026-12-17 ----
BANK.push(
 {id:'world-club',cat:'Champions League',q:'Name a club that won the FIFA Club World Cup or the Intercontinental Cup between 2000 and 2026.',
  a:['Real Madrid|4|madrid','Barcelona|4|barca','Chelsea|3','Liverpool|3','Manchester United|3|man utd,man united','Manchester City|3|man city','Bayern Munich|3|bayern,bayern munchen','Paris Saint-Germain|3|psg,paris','AC Milan|2|milan','Inter Milan|2|inter,internazionale','Corinthians|2','Porto|2|fc porto','Boca Juniors|2|boca','São Paulo|1|sao paulo','Internacional|1|inter porto alegre,sc internacional']},
 {id:'ferran',cat:'Career path',q:'Name a club Ferran Torres has played for in a top-flight league (up to December 2026).',
  a:['Barcelona|4|barca','Manchester City|3|man city','Valencia|3','Paris Saint-Germain|2|psg,paris']},
 {id:'atkinson-m',cat:'Dugout',q:'Name a club Ron Atkinson managed.',
  a:['Manchester United|4|man utd,man united','West Bromwich Albion|3|west brom,wba','Aston Villa|3|villa','Sheffield Wednesday|3|sheff wed,wednesday','Coventry City|2|coventry','Atlético Madrid|2|atletico madrid,atletico','Nottingham Forest|2|forest,nottm forest','Cambridge United|1|cambridge','Kettering Town|1|kettering']}
);
PUTTS.push(
 {d:2,q:'Which club beat Mamelodi Sundowns 2–0 in Qatar to win the FIFA Intercontinental Cup in December 2026?',a:'Paris Saint-Germain',w:['Real Madrid','Bayern Munich','Chelsea']},
 {d:3,q:'Who scored Paris Saint-Germain’s opening goal in the 2026 Intercontinental Cup final?',a:'Ferran Torres',w:['Ousmane Dembélé','Bradley Barcola','Gonçalo Ramos']},
 {d:1,q:'Which club did Ferran Torres join from Manchester City in January 2022?',a:'Barcelona',w:['Real Madrid','Valencia','Atlético Madrid']},
 {d:2,q:'Which Spanish club did Ron Atkinson manage in 1988/89?',a:'Atlético Madrid',w:['Real Betis','Valencia','Real Sociedad']},
 {d:3,q:'Which club won the 2008 Club World Cup, beating LDU Quito in the final in Japan?',a:'Manchester United',w:['Barcelona','AC Milan','Liverpool']},
 {d:2,q:'Which Brazilian club did Liverpool beat in the 2019 Club World Cup final?',a:'Flamengo',w:['Palmeiras','Grêmio','Santos']}
);

// ---- Refresh 2026-12-18 ----
BANK.push(
 {id:'lg-cup-sf-2627',cat:'League Cup',q:'Name one of the four clubs that reached the 2026/27 League Cup semi-finals.',
  a:['Manchester City|4|man city','Liverpool|4','Everton|3|toffees','Crystal Palace|2|palace']},
 {id:'joe-cole',cat:'Career path',q:'Name a club Joe Cole played for (loans count).',
  a:['Chelsea|4','West Ham United|3|west ham,hammers','Liverpool|3','Aston Villa|2|villa','Lille|2|losc','Coventry City|2|coventry','Tampa Bay Rowdies|1|tampa bay,rowdies']},
 {id:'souness-m',cat:'Dugout',q:'Name a club Graeme Souness managed (player-manager spells count).',
  a:['Liverpool|4','Rangers|4','Blackburn Rovers|3|blackburn','Newcastle United|3|newcastle,toon','Southampton|2|saints','Galatasaray|2|gala','Benfica|2','Torino|1']}
);
PUTTS.push(
 {d:2,q:'Which club beat Sunderland 1–0 at Selhurst Park to reach the League Cup semi-finals in December 2026?',a:'Crystal Palace',w:['Brentford','Fulham','Bournemouth']},
 {d:3,q:'Who scored Crystal Palace’s long-range winner against Sunderland in the League Cup quarter-finals in December 2026?',a:'Quinten Timber',w:['Jean-Philippe Mateta','Ismaïla Sarr','Adam Wharton']},
 {d:2,q:'Which club were Manchester City drawn against in the 2026/27 League Cup semi-finals?',a:'Everton',w:['Liverpool','Crystal Palace','Arsenal']},
 {d:3,q:'Who scored twice in Liverpool’s 4–2 League Cup quarter-final win over Bournemouth in December 2026?',a:'Víctor Muñoz',w:['Trey Nyoni','James McConnell','Rio Ngumoha']},
 {d:2,q:'Which French club did Joe Cole join on loan from Liverpool in 2011?',a:'Lille',w:['Lyon','Marseille','Monaco']},
 {d:3,q:'Graeme Souness famously planted a flag in Fenerbahçe’s pitch as manager of which club?',a:'Galatasaray',w:['Beşiktaş','Trabzonspor','Benfica']}
);

// ---- Refresh 2026-12-19 ----
BANK.push(
 {id:'ince',cat:'Career path',q:'Name a club Paul Ince played for at senior level.',
  a:['Manchester United|4|man utd,man united','West Ham United|3|west ham,hammers','Liverpool|3','Inter Milan|3|inter,internazionale','Middlesbrough|2|boro','Wolverhampton Wanderers|2|wolves','Swindon Town|1|swindon','Macclesfield Town|1|macclesfield']},
 {id:'bruce-m',cat:'Dugout',q:'Name a club Steve Bruce has managed (up to mid-2025).',
  a:['Newcastle United|4|newcastle,toon','Sunderland|3','Aston Villa|3|villa','Birmingham City|3|birmingham,blues','Hull City|3|hull','Wigan Athletic|2|wigan','Crystal Palace|2|palace','Sheffield Wednesday|2|sheff wed,wednesday','West Bromwich Albion|2|west brom,wba','Blackpool|2|seasiders','Sheffield United|1|sheff utd,blades','Huddersfield Town|1|huddersfield']},
 {id:'keegan-m',cat:'Dugout',q:'Name a club or country Kevin Keegan managed.',
  a:['Newcastle United|4|newcastle,toon','England|3|three lions','Manchester City|3|man city','Fulham|2']}
);
PUTTS.push(
 {d:1,q:'Which club did Kevin Keegan manage when they finished second in 1995/96 after leading the table by 12 points?',a:'Newcastle United',w:['Liverpool','Manchester City','Fulham']},
 {d:2,q:'Kevin Keegan managed which club to the First Division title in 2001/02?',a:'Manchester City',w:['Fulham','Newcastle United','Bolton Wanderers']},
 {d:2,q:'Which club did Paul Ince join from West Ham United in 1989?',a:'Manchester United',w:['Liverpool','Arsenal','Tottenham Hotspur']},
 {d:3,q:'Which Italian club did Paul Ince join from Manchester United in 1995?',a:'Inter Milan',w:['AC Milan','Juventus','Lazio']},
 {d:3,q:'Steve Bruce managed which club to the 2014 FA Cup final, where they lost to Arsenal after extra time?',a:'Hull City',w:['Wigan Athletic','Sunderland','Birmingham City']}
);

// ---- Refresh 2026-12-20 ----
BANK.push(
 {id:'pl-runners',cat:'Premier League',q:'Name a club that finished runners-up in the Premier League between 1992/93 and 2024/25.',
  a:['Arsenal|4|gunners','Manchester United|4|man utd,man united','Liverpool|4','Chelsea|3','Manchester City|3|man city','Newcastle United|2|newcastle,toon','Tottenham Hotspur|2|spurs,tottenham','Aston Villa|1|villa','Blackburn Rovers|1|blackburn']},
 {id:'barry',cat:'Career path',q:'Name a club Gareth Barry played for (loans count).',
  a:['Aston Villa|4|villa','Manchester City|3|man city','Everton|3|toffees','West Bromwich Albion|2|west brom,wba']},
 {id:'hodgson-m',cat:'Dugout',q:'Name an English club, or England, that Roy Hodgson managed (up to mid-2025).',
  a:['England|4|three lions','Crystal Palace|4|palace','Liverpool|3','Fulham|3','West Bromwich Albion|3|west brom,wba','Watford|2|hornets','Blackburn Rovers|2|blackburn','Bristol City|1']}
);
PUTTS.push(
 {d:1,q:'Which club finished Premier League runners-up three seasons in a row, from 2022/23 to 2024/25?',a:'Arsenal',w:['Liverpool','Manchester City','Newcastle United']},
 {d:1,q:'Which club did Gareth Barry join from Aston Villa in 2009?',a:'Manchester City',w:['Liverpool','Arsenal','Everton']},
 {d:2,q:'Which club finished runners-up to Blackburn Rovers in the 1994/95 Premier League?',a:'Manchester United',w:['Newcastle United','Nottingham Forest','Liverpool']},
 {d:2,q:'Roy Hodgson’s Fulham lost the 2010 Europa League final to which club?',a:'Atlético Madrid',w:['Sevilla','Hamburg','Valencia']},
 {d:3,q:'Which national team did Roy Hodgson lead to the 1994 World Cup?',a:'Switzerland',w:['Finland','United Arab Emirates','Sweden']},
 {d:3,q:'Which club finished runners-up in the first Premier League season, 1992/93?',a:'Aston Villa',w:['Norwich City','Blackburn Rovers','Queens Park Rangers']}
);

// ---- Refresh 2026-12-21 ----
BANK.push(
 {id:'parker',cat:'Career path',q:'Name a club Scott Parker played for (loans count).',
  a:['Chelsea|4','Tottenham Hotspur|3|spurs,tottenham','West Ham United|3|west ham,hammers','Newcastle United|3|newcastle,toon','Charlton Athletic|3|charlton','Fulham|2|cottagers','Norwich City|1|norwich']},
 {id:'gerrard-p',cat:'Career path',q:'Name a club Steven Gerrard played for at senior level.',
  a:['Liverpool|4','LA Galaxy|2|galaxy,los angeles galaxy']},
 {id:'comm-shield',cat:'FA Cup',q:'Name a club that won the FA Community Shield between 2015 and 2025.',
  a:['Arsenal|4|gunners','Manchester City|4|man city','Liverpool|3','Manchester United|3|man utd,man united','Leicester City|2|leicester,foxes','Crystal Palace|2|palace']}
);
PUTTS.push(
 {d:2,q:'Which club sacked Gary O’Neil as head coach in December 2026, six months after appointing him?',a:'Ipswich Town',w:['Wolves','Bournemouth','Brighton & Hove Albion']},
 {d:2,q:'Gary O’Neil’s last game as Ipswich head coach was a 4–0 defeat away to which club in December 2026?',a:'Brighton & Hove Albion',w:['Fulham','Brentford','Bournemouth']},
 {d:3,q:'Who resigned as Ipswich Town manager in 2026, soon after leading them back to the Premier League?',a:'Kieran McKenna',w:['Paul Lambert','Mick McCarthy','Paul Hurst']},
 {d:1,q:'Which club did Scott Parker join from Charlton Athletic in 2004?',a:'Chelsea',w:['Arsenal','Tottenham Hotspur','Newcastle United']},
 {d:1,q:'Which American club did Steven Gerrard join after leaving Liverpool in 2015?',a:'LA Galaxy',w:['New York City FC','Inter Miami','Toronto FC']},
 {d:2,q:'Which club won the 2025 Community Shield, beating Liverpool on penalties?',a:'Crystal Palace',w:['Chelsea','Newcastle United','Tottenham Hotspur']},
 {d:3,q:'Leicester City won the 2021 Community Shield by beating which club 1–0?',a:'Manchester City',w:['Manchester United','Chelsea','Liverpool']}
);

// ---- Refresh 2026-12-22 ----
BANK.push(
 {id:'dublin',cat:'Career path',q:'Name a club Dion Dublin played for in league football (loans count).',
  a:['Coventry City|4|coventry,sky blues','Aston Villa|3|villa','Manchester United|3|man utd,man united','Cambridge United|2|cambridge','Leicester City|2|leicester,foxes','Norwich City|2|norwich,canaries','Celtic|2','Millwall|1']},
 {id:'mccarthy-m',cat:'Dugout',q:'Name a club or country Mick McCarthy managed between 1992 and 2023.',
  a:['Republic of Ireland|4|ireland,eire','Wolverhampton Wanderers|3|wolves','Ipswich Town|3|ipswich','Sunderland|3','Millwall|2','Cardiff City|2|cardiff','Blackpool|2|seasiders','APOEL|1|apoel nicosia']},
 {id:'euro20-hosts',cat:'Euros',q:'Name one of the 11 countries that hosted matches at Euro 2020 (played in 2021).',
  a:['England|4','Italy|4','Germany|3','Spain|3','Scotland|3','Netherlands|3|holland','Denmark|2','Hungary|2','Russia|2','Romania|1','Azerbaijan|1']}
);
PUTTS.push(
 {d:2,q:'Which club were bottom of the Premier League after losing 3–2 at Arsenal on 20 December 2026?',a:'Manchester United',w:['Ipswich Town','Crystal Palace','Sunderland']},
 {d:3,q:'Who scored both Manchester United goals in their 3–2 defeat at Arsenal in December 2026?',a:'Bruno Fernandes',w:['Matheus Cunha','Harry Maguire','Diogo Dalot']},
 {d:1,q:'Which club did Dion Dublin join from Cambridge United in 1992?',a:'Manchester United',w:['Coventry City','Aston Villa','Leeds United']},
 {d:2,q:'Mick McCarthy managed the Republic of Ireland at which World Cup?',a:'2002',w:['1994','1998','2006']},
 {d:3,q:'Which club did Mick McCarthy lead to the Championship title in 2008/09?',a:'Wolverhampton Wanderers',w:['Ipswich Town','Sunderland','Reading']},
 {d:2,q:'Which Azerbaijani city hosted matches at Euro 2020?',a:'Baku',w:['Ganja','Tbilisi','Yerevan']}
);

// ---- Refresh 2026-12-23 ----
BANK.push(
 {id:'speed',cat:'Career path',q:'Name a club Gary Speed played for.',
  a:['Newcastle United|4|newcastle,toon','Leeds United|4|leeds','Everton|3|toffees','Bolton Wanderers|2|bolton','Sheffield United|2|sheff utd,blades']},
 {id:'southgate-p',cat:'Career path',q:'Name a club Gareth Southgate played for.',
  a:['Aston Villa|4|villa','Crystal Palace|3|palace','Middlesbrough|3|boro']},
 {id:'ranieri-m',cat:'Dugout',q:'Name a club or country Claudio Ranieri managed between 1986 and mid-2025.',
  a:['Chelsea|4','Leicester City|4|leicester,foxes','Roma|3|as roma','Juventus|3|juve','Inter Milan|3|inter,internazionale','Valencia|3','Napoli|2','Fiorentina|2','Monaco|2|as monaco','Fulham|2|cottagers','Watford|2|hornets','Atlético Madrid|2|atletico madrid,atletico','Cagliari|2','Parma|1','Greece|1','Nantes|1|fc nantes','Sampdoria|1','Vigor Lamezia|1|lamezia','Campania Puteolana|1|puteolana']}
);
PUTTS.push(
 {d:2,q:'Who scored twice as Liverpool beat Tottenham 2–1 at Anfield on 19 December 2026?',a:'Cody Gakpo',w:['Hugo Ekitiké','Florian Wirtz','Alexander Isak']},
 {d:1,q:'Who scored both goals as Manchester City beat Hull City 2–1 on 19 December 2026?',a:'Erling Haaland',w:['Phil Foden','Omar Marmoush','Rayan Cherki']},
 {d:2,q:'Which club did Gary Speed join from Leeds United in 1996?',a:'Everton',w:['Newcastle United','Bolton Wanderers','Sheffield United']},
 {d:2,q:'Gareth Southgate captained which club to the First Division title in 1993/94?',a:'Crystal Palace',w:['Middlesbrough','Aston Villa','Nottingham Forest']},
 {d:3,q:'Which club did Claudio Ranieri manage immediately before joining Chelsea in 2000?',a:'Atlético Madrid',w:['Valencia','Fiorentina','Parma']}
);

// ---- Refresh 2026-12-24 ----
BANK.push(
 {id:'phillips',cat:'Career path',q:'Name a club Kevin Phillips played for in the Premier League or Football League (loans count).',
  a:['Sunderland|4|black cats','Watford|3|hornets','Southampton|3|saints','Blackpool|3|seasiders','Aston Villa|2|villa','West Bromwich Albion|2|west brom,wba','Birmingham City|2|birmingham,blues','Crystal Palace|2|palace','Leicester City|1|leicester,foxes']},
 {id:'dyche-m',cat:'Dugout',q:'Name a club Sean Dyche managed between 2011 and 2025.',
  a:['Burnley|4|clarets','Everton|4|toffees','Nottingham Forest|2|forest,nottm forest','Watford|2|hornets']},
 {id:'fa-cup-cardiff',cat:'FA Cup',q:'Name a club that won an FA Cup final at the Millennium Stadium in Cardiff (2001 to 2006).',
  a:['Arsenal|4|gunners','Liverpool|3','Manchester United|3|man utd,man united']}
);
PUTTS.push(
 {d:1,q:'Which stadium hosted the FA Cup final from 2001 to 2006 while Wembley was rebuilt?',a:'Millennium Stadium',w:['Old Trafford','Villa Park','Twickenham']},
 {d:1,q:'Sean Dyche managed which club from 2012 to 2022?',a:'Burnley',w:['Watford','Everton','Stoke City']},
 {d:2,q:'Kevin Phillips won the 1999/2000 European Golden Shoe while playing for which club?',a:'Sunderland',w:['Watford','Southampton','Aston Villa']},
 {d:2,q:'Which club did Liverpool beat on penalties in the 2006 FA Cup final, after Steven Gerrard’s late equaliser?',a:'West Ham United',w:['Arsenal','Southampton','Millwall']},
 {d:3,q:'Who scored twice late on as Liverpool beat Arsenal 2–1 in the 2001 FA Cup final?',a:'Michael Owen',w:['Emile Heskey','Robbie Fowler','Gary McAllister']},
 {d:3,q:'Who scored Crystal Palace’s extra-time penalty winner against Watford in the 2013 Championship play-off final?',a:'Kevin Phillips',w:['Wilfried Zaha','Glenn Murray','Yannick Bolasie']}
);

// ---- Refresh 2026-12-25 ----
BANK.push(
 {id:'vialli',cat:'Career path',q:'Name a club Gianluca Vialli played for.',
  a:['Chelsea|4','Juventus|4|juve','Sampdoria|3|samp','Cremonese|1']},
 {id:'houllier-m',cat:'Dugout',q:'Name a club Gérard Houllier managed (national teams do not count).',
  a:['Liverpool|4','Lyon|3|olympique lyonnais,ol','Aston Villa|3|villa','Paris Saint-Germain|2|psg,paris','Lens|2|rc lens','Le Touquet|1|le touquet ac','Noeux-les-Mines|1|noeux,noeux les mines']},
 {id:'afcon-host',cat:'AFCON',q:'Name a country that hosted or co-hosted an Africa Cup of Nations played between 2000 and 2024.',
  a:['Egypt|4','South Africa|3','Ghana|3','Nigeria|3','Ivory Coast|3|cote d ivoire,cote divoire','Cameroon|3','Tunisia|2','Gabon|2','Equatorial Guinea|2','Angola|2','Mali|1']}
);
PUTTS.push(
 {d:1,q:'Which club did Gianluca Vialli join on a free transfer from Juventus in 1996?',a:'Chelsea',w:['Arsenal','Liverpool','Tottenham Hotspur']},
 {d:2,q:'Gianluca Vialli captained which club to Champions League victory over Ajax in 1996?',a:'Juventus',w:['Sampdoria','AC Milan','Inter Milan']},
 {d:2,q:'In which season did Gérard Houllier lead Liverpool to the League Cup, FA Cup and UEFA Cup treble?',a:'2000/01',w:['1999/00','2001/02','2002/03']},
 {d:3,q:'Which club did Gérard Houllier lead to Ligue 1 titles in 2006 and 2007?',a:'Lyon',w:['Lens','Paris Saint-Germain','Lille']},
 {d:3,q:'Which two countries co-hosted the 2012 Africa Cup of Nations?',a:'Equatorial Guinea and Gabon',w:['Ghana and Nigeria','Mali and Senegal','Cameroon and Gabon']},
 {d:3,q:'Which country won the 2012 Africa Cup of Nations, beating Ivory Coast on penalties in Libreville?',a:'Zambia',w:['Ghana','Mali','Gabon']}
);

// ---- Refresh 2026-12-26 ----
BANK.push(
 {id:'shilton',cat:'Career path',q:'Name a club Peter Shilton made a Football League appearance for.',
  a:['Nottingham Forest|4|forest,nottm forest','Leicester City|3|leicester,foxes','Southampton|3|saints','Derby County|3|derby,rams','Stoke City|2|stoke','Plymouth Argyle|2|plymouth','Leyton Orient|1|orient','Bolton Wanderers|1|bolton']},
 {id:'walter-smith-m',cat:'Dugout',q:'Name a club or senior national team Walter Smith managed.',
  a:['Rangers|4|gers','Everton|3|toffees','Scotland|3|scotland b']},
 {id:'champ-po-00-14',cat:'EFL',q:'Name a club that won the second-tier play-off final (First Division or Championship) between 2000 and 2014.',
  a:['West Ham United|4|west ham,hammers','Crystal Palace|3|palace','Blackpool|3|seasiders','Swansea City|3|swansea','Queens Park Rangers|3|qpr','Hull City|3|hull','Burnley|3|clarets','Ipswich Town|2|ipswich','Bolton Wanderers|2|bolton','Birmingham City|2|birmingham,blues','Wolverhampton Wanderers|2|wolves','Watford|2|hornets','Derby County|2|derby,rams']}
);
PUTTS.push(
 {d:1,q:'Which club’s fans are famous for singing “You’ll Never Walk Alone” at Anfield?',a:'Liverpool',w:['Everton','Manchester United','Leeds United']},
 {d:2,q:'Which club did Peter Shilton make his league debut for in 1966?',a:'Leicester City',w:['Stoke City','Nottingham Forest','Derby County']},
 {d:3,q:'Peter Shilton made his 1,000th Football League appearance in December 1996 for which club?',a:'Leyton Orient',w:['Plymouth Argyle','Bolton Wanderers','Derby County']},
 {d:2,q:'Which English club did Walter Smith manage between his two spells in charge of Rangers?',a:'Everton',w:['Middlesbrough','Sunderland','Leeds United']},
 {d:2,q:'Scott Sinclair scored a hat-trick as which club won the 2011 Championship play-off final?',a:'Swansea City',w:['Reading','Cardiff City','Norwich City']},
 {d:3,q:'Which club won the 2005 Championship play-off final, beating Preston North End 1–0?',a:'West Ham United',w:['Derby County','Ipswich Town','Wolves']}
);

// ---- Refresh 2026-12-27 ----
BANK.push(
 {id:'gullit',cat:'Career path',q:'Name a club Ruud Gullit played for.',
  a:['AC Milan|4|milan','Chelsea|4','Feyenoord|3','PSV Eindhoven|3|psv','Sampdoria|2|samp','Haarlem|1|hfc haarlem']},
 {id:'gullit-m',cat:'Dugout',q:'Name a club Ruud Gullit managed.',
  a:['Chelsea|4','Newcastle United|4|newcastle,toon','Feyenoord|2','LA Galaxy|2|galaxy,los angeles galaxy','Terek Grozny|1|terek,akhmat grozny']},
 {id:'copa-hosts',cat:'Copa América',q:'Name a country that hosted a Copa América between 2001 and 2024.',
  a:['Brazil|4','USA|3|united states,america','Argentina|3','Chile|2','Colombia|2','Peru|2','Venezuela|1']}
);
PUTTS.push(
 {d:1,q:'Which country hosted the 2016 Copa América Centenario?',a:'USA',w:['Brazil','Mexico','Argentina']},
 {d:2,q:'Who was Chelsea’s player-manager when they won the 1997 FA Cup?',a:'Ruud Gullit',w:['Gianluca Vialli','Glenn Hoddle','Bobby Gould']},
 {d:2,q:'Who replaced Kenny Dalglish as Newcastle United manager in 1998?',a:'Ruud Gullit',w:['Bobby Robson','Kevin Keegan','Graeme Souness']},
 {d:2,q:'Which country won the 2011 Copa América in Argentina?',a:'Uruguay',w:['Argentina','Paraguay','Brazil']},
 {d:3,q:'In which year did Ruud Gullit win the Ballon d’Or?',a:'1987',w:['1986','1988','1989']},
 {d:3,q:'Which country won the 2001 Copa América on home soil?',a:'Colombia',w:['Mexico','Honduras','Brazil']}
);

// ---- Refresh 2026-12-28 ----
BANK.push(
 {id:'dicanio',cat:'Career path',q:'Name a club Paolo Di Canio played for (loans count).',
  a:['West Ham United|4|west ham,hammers','Lazio|4','Sheffield Wednesday|3|sheff wed,wednesday','Celtic|3','Charlton Athletic|3|charlton','Juventus|2|juve','AC Milan|2|milan','Napoli|2','Ternana|1','Cisco Roma|1|atletico roma']},
 {id:'warnock-m',cat:'Dugout',q:'Name a club Neil Warnock managed (up to 2024).',
  a:['Sheffield United|4|sheff utd,blades','Crystal Palace|3|palace','Cardiff City|3|cardiff','Queens Park Rangers|3|qpr','Leeds United|3|leeds','Middlesbrough|2|boro','Huddersfield Town|2|huddersfield','Plymouth Argyle|2|plymouth','Notts County|2','Rotherham United|2|rotherham','Aberdeen|2','Bury|1','Oldham Athletic|1|oldham','Scarborough|1','Torquay United|1|torquay','Burton Albion|1|burton','Gainsborough Trinity|1|gainsborough']},
 {id:'ucl-outside',cat:'Champions League',q:'Name a club from outside England, Spain, Italy and Germany that won the European Cup or Champions League between 1956 and 2025.',
  a:['Ajax|4','Porto|3|fc porto','Benfica|3','Celtic|3','Paris Saint-Germain|3|psg,paris','Marseille|2|om,olympique marseille','PSV Eindhoven|2|psv','Feyenoord|2','Steaua Bucharest|1|steaua,fcsb,steaua bucuresti','Red Star Belgrade|1|red star,crvena zvezda']}
);
PUTTS.push(
 {d:1,q:'Which Scottish club became the first British winners of the European Cup in 1967?',a:'Celtic',w:['Rangers','Aberdeen','Hearts']},
 {d:2,q:'Which club sacked Gary O’Neil in December 2026, after a 4–0 defeat away to Brighton?',a:'Ipswich Town',w:['Bournemouth','West Ham United','Crystal Palace']},
 {d:2,q:'Paolo Di Canio was banned for 11 matches for pushing referee Paul Alcock in 1998 while playing for which club?',a:'Sheffield Wednesday',w:['West Ham United','Celtic','Charlton Athletic']},
 {d:2,q:'Which club did Paolo Di Canio manage to the League Two title in 2011/12?',a:'Swindon Town',w:['Sunderland','Bristol Rovers','Oxford United']},
 {d:2,q:'Which Dutch club won the 1988 European Cup, beating Benfica on penalties?',a:'PSV Eindhoven',w:['Ajax','Feyenoord','AZ Alkmaar']},
 {d:3,q:'Neil Warnock holds the English record for promotions won as a manager. How many did he win?',a:'8',w:['6','7','10']}
);

// ---- Refresh 2026-12-29 ----
BANK.push(
 {id:'henderson',cat:'Career path',q:'Name a club Jordan Henderson has played for (loans count, up to 2025).',
  a:['Liverpool|4','Sunderland|3|black cats','Ajax|2','Al-Ettifaq|2|al ettifaq,ettifaq','Brentford|2|bees','Coventry City|1|coventry,sky blues']},
 {id:'mcclaren-m',cat:'Dugout',q:'Name a club or country Steve McClaren has managed (up to 2025).',
  a:['England|4|three lions','Middlesbrough|4|boro','Twente|3|fc twente','Derby County|3|derby,rams','Newcastle United|3|newcastle,toon','Wolfsburg|2|vfl wolfsburg','Nottingham Forest|2|forest,nottm forest','Queens Park Rangers|2|qpr','Jamaica|2|reggae boyz']},
 {id:'lg-cup-lower',cat:'League Cup',q:'Name a club that won the League Cup while playing outside the top flight (1961 to 2026).',
  a:['Aston Villa|3|villa','Sheffield Wednesday|3|sheff wed,wednesday','Queens Park Rangers|2|qpr','Swindon Town|2|swindon','Norwich City|1|norwich,canaries']}
);
PUTTS.push(
 {d:2,q:'Who scored a hat-trick as Chelsea won 3–1 at Coventry City on 27 December 2026?',a:'João Pedro',w:['Cole Palmer','Liam Delap','Pedro Neto']},
 {d:2,q:'Axel Disasi’s late header earned which club a 1–1 draw with leaders Arsenal on 27 December 2026?',a:'Crystal Palace',w:['Fulham','Brentford','Everton']},
 {d:2,q:'Marcus Rashford scored his first Manchester United goal in over two years against which club on 27 December 2026?',a:'Nottingham Forest',w:['Coventry City','Hull City','Sunderland']},
 {d:3,q:'Who scored twice as Brighton won 4–0 at Fulham on Boxing Day 2026?',a:'Jack Hinshelwood',w:['Yasin Ayari','Charalampos Kostoulas','Kaoru Mitoma']},
 {d:2,q:'Steve McClaren led which club to the 2004 League Cup, its first major trophy?',a:'Middlesbrough',w:['Bolton Wanderers','Charlton Athletic','Blackburn Rovers']},
 {d:3,q:'Which Second Division club beat Manchester United in the 1991 League Cup final?',a:'Sheffield Wednesday',w:['Oldham Athletic','Notts County','West Ham United']}
);

// ---- Refresh 2026-12-30 ----
BANK.push(
 {id:'kanu',cat:'Career path',q:'Name a European club Nwankwo Kanu played for.',
  a:['Arsenal|4|gunners','Portsmouth|3|pompey','Ajax|3','Inter Milan|2|inter,internazionale','West Bromwich Albion|2|west brom,wba']},
 {id:'hoddle-m',cat:'Dugout',q:'Name a club or country Glenn Hoddle managed (player-manager spells count).',
  a:['England|4|three lions','Tottenham Hotspur|3|spurs,tottenham','Chelsea|3','Southampton|2|saints','Swindon Town|2|swindon','Wolverhampton Wanderers|2|wolves']},
 {id:'weuro-finals',cat:'Women’s game',q:'Name a country that reached a Women’s Euros final between 1984 and 2025.',
  a:['England|4|lionesses','Germany|4|west germany','Spain|3','Norway|3','Sweden|2','Netherlands|2|holland','Italy|2','Denmark|1']}
);
PUTTS.push(
 {d:2,q:'Which club won 5–0 away at Hull City in the Premier League on 29 December 2026?',a:'Leeds United',w:['Aston Villa','Sunderland','Everton']},
 {d:3,q:'Which substitute scored twice as Leeds United won 5–0 at Hull City on 29 December 2026?',a:'Anton Stach',w:['Brenden Aaronson','Joël Piroe','Wilfried Gnonto']},
 {d:3,q:'Which goalkeeper kept a clean sheet on his Premier League debut as Manchester City drew 0–0 at Everton on 29 December 2026?',a:'Gerónimo Rulli',w:['Gianluigi Donnarumma','James Trafford','Stefan Ortega']},
 {d:2,q:'Which club did Kanu join from Inter Milan in 1999?',a:'Arsenal',w:['Chelsea','West Ham United','Liverpool']},
 {d:2,q:'Glenn Hoddle left which club to become England manager in 1996?',a:'Chelsea',w:['Swindon Town','Tottenham Hotspur','Southampton']},
 {d:3,q:'Which country beat Italy in the 1993 Women’s Euros final?',a:'Norway',w:['Germany','Sweden','Denmark']}
);

// ---- Refresh 2026-12-31 ----
BANK.push(
 {id:'ramsey-a',cat:'Career path',q:'Name a club Aaron Ramsey played for (loans count, up to 2025).',
  a:['Arsenal|4|gunners','Cardiff City|3|cardiff,bluebirds','Juventus|3|juve','Rangers|2','Nice|2|ogc nice','Nottingham Forest|1|forest,nottm forest','Pumas UNAM|1|pumas,unam']},
 {id:'martinez-m',cat:'Dugout',q:'Name a club or country Roberto Martínez has managed (up to 2025).',
  a:['Everton|4|toffees','Wigan Athletic|3|wigan','Belgium|3','Portugal|3','Swansea City|2|swansea,swans']},
 {id:'euro-boot',cat:'Euros',p:1,q:'Name a player who was top or joint-top scorer at a men’s Euros from 1996 to 2020 (played in 2021).',
  a:['Alan Shearer|4','Cristiano Ronaldo|4|ronaldo,cr7','Antoine Griezmann|3|griezmann','David Villa|2','Fernando Torres|2','Patrick Kluivert|2','Patrik Schick|2','Mario Balotelli|2','Milan Baroš|1','Savo Milošević|1','Mario Mandžukić|1','Mario Gómez|1','Alan Dzagoev|1']}
);
PUTTS.push(
 {d:3,q:'Who scored Arsenal’s winner as they came from behind to win 2–1 at Fulham on 30 December 2026?',a:'Christos Tzolis',w:['Bukayo Saka','Gabriel Martinelli','Viktor Gyökeres']},
 {d:2,q:'Who scored twice as Chelsea won 4–0 at Ipswich Town on 30 December 2026?',a:'Moisés Caicedo',w:['Cole Palmer','Enzo Fernández','Pedro Neto']},
 {d:3,q:'Which Sunderland goalkeeper saved a Bruno Fernandes penalty at Old Trafford on 30 December 2026?',a:'Robin Roefs',w:['Anthony Patterson','Simon Moore','Lee Nicholls']},
 {d:2,q:'Which club came from 2–0 down to win 5–2 at Aston Villa on 30 December 2026?',a:'Liverpool',w:['Arsenal','Chelsea','Manchester City']},
 {d:2,q:'Which club appointed Aaron Ramsey as head coach in December 2026, hiring him from Oxford United?',a:'Bristol City',w:['Cardiff City','Swansea City','Plymouth Argyle']},
 {d:2,q:'Aaron Ramsey scored Arsenal’s extra-time winner in the 2014 FA Cup final against which club?',a:'Hull City',w:['Wigan Athletic','Aston Villa','Chelsea']}
);

// ---- Refresh 2027-01-01 ----
BANK.push(
 {id:'evra',cat:'Career path',q:'Name a club Patrice Evra played for at senior level.',
  a:['Manchester United|4|man utd,man united','Juventus|3|juve','Monaco|3|as monaco','Marseille|2|om,olympique marseille','West Ham United|2|west ham,hammers','Nice|1|ogc nice','Monza|1','Marsala|1']},
 {id:'vangaal-m',cat:'Dugout',q:'Name a club or country Louis van Gaal managed.',
  a:['Manchester United|4|man utd,man united','Barcelona|4|barca','Ajax|4','Netherlands|3|holland','Bayern Munich|3|bayern,bayern munchen','AZ Alkmaar|2|az']},
 {id:'lg-cup-losers',cat:'League Cup',q:'Name a club that lost a League Cup final between 2000 and 2026.',
  a:['Arsenal|4|gunners','Chelsea|4','Tottenham Hotspur|3|spurs,tottenham','Liverpool|3','Manchester United|3|man utd,man united','Newcastle United|3|newcastle,toon','Aston Villa|2|villa','Southampton|2|saints','Sunderland|2','Bradford City|2|bradford','Cardiff City|2|cardiff','Wigan Athletic|2|wigan','Bolton Wanderers|2|bolton','Birmingham City|2|birmingham,blues','Tranmere Rovers|1|tranmere']}
);
PUTTS.push(
 {d:2,q:'Which club won 2–1 away at Dundee United in the Scottish Premiership on 30 December 2026?',a:'Celtic',w:['Rangers','Hearts','Aberdeen']},
 {d:1,q:'Which club beat Dundee 3–0 at Ibrox on 30 December 2026?',a:'Rangers',w:['Celtic','Hibernian','Kilmarnock']},
 {d:2,q:'Which club did Patrice Evra join Manchester United from in January 2006?',a:'Monaco',w:['Nice','Marseille','Lyon']},
 {d:2,q:'Louis van Gaal led which national team to third place at the 2014 World Cup?',a:'Netherlands',w:['Belgium','Germany','Costa Rica']},
 {d:3,q:'In which year did Louis van Gaal’s Ajax win the Champions League?',a:'1995',w:['1992','1996','1997']},
 {d:2,q:'Which club beat League Two side Bradford City 5–0 in the 2013 League Cup final?',a:'Swansea City',w:['Aston Villa','Arsenal','Wigan Athletic']},
 {d:3,q:'Which club beat Tranmere Rovers in the 2000 League Cup final?',a:'Leicester City',w:['Aston Villa','Middlesbrough','Birmingham City']}
);

// ---- Refresh 2027-01-02 ----
BANK.push(
 {id:'calvert-lewin',cat:'Career path',q:'Name a club Dominic Calvert-Lewin has played for (loans count, up to January 2027).',
  a:['Everton|4|toffees','Leeds United|3|leeds','Sheffield United|2|sheff utd,blades','Northampton Town|1|northampton,cobblers','Stalybridge Celtic|1|stalybridge']},
 {id:'bryan-robson-m',cat:'Dugout',q:'Name a club or country Bryan Robson managed (player-manager spells count).',
  a:['Middlesbrough|4|boro','West Bromwich Albion|3|west brom,wba','Bradford City|2|bradford','Sheffield United|2|sheff utd,blades','Thailand|1']},
 {id:'jack-charlton-m',cat:'Dugout',q:'Name a club or country Jack Charlton managed.',
  a:['Republic of Ireland|4|ireland,eire','Middlesbrough|3|boro','Sheffield Wednesday|2|sheff wed,wednesday','Newcastle United|2|newcastle,toon']}
);
PUTTS.push(
 {d:2,q:'Who scored against his former club as Leeds United beat Everton 3–1 on New Year’s Day 2027?',a:'Dominic Calvert-Lewin',w:['Joël Piroe','Lukas Nmecha','Brenden Aaronson']},
 {d:2,q:'Which club beat Preston North End 7–1 on New Year’s Day 2027 to stay top of the Championship?',a:'Middlesbrough',w:['West Bromwich Albion','Stoke City','Southampton']},
 {d:3,q:'Which midfielder scored twice in Middlesbrough’s 7–1 win over Preston on New Year’s Day 2027?',a:'Aidan Morris',w:['Hayden Hackney','Riley McGree','Jonny Howson']},
 {d:2,q:'Which club did Bryan Robson join as player-manager in 1994, leaving Manchester United?',a:'Middlesbrough',w:['West Bromwich Albion','Bradford City','Sheffield United']},
 {d:3,q:'Which national team did Bryan Robson manage from 2009 to 2011?',a:'Thailand',w:['Vietnam','Malaysia','Singapore']},
 {d:2,q:'Jack Charlton led which country to the quarter-finals of the 1990 World Cup?',a:'Republic of Ireland',w:['Northern Ireland','Scotland','Wales']}
);
