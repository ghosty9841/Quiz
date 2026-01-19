// data

let data;
let questionbank={
  "Cricket": [
    [
      { "question": "How many players are there in a cricket team?", "options": ["9", "10", "11", "12"], "answer": 2 },
      { "question": "Which country won the ICC Cricket World Cup 2019?", "options": ["India", "England", "Australia", "New Zealand"], "answer": 1 },
      { "question": "What does LBW stand for?", "options": ["Leg By Wicket", "Leg Before Wicket", "Long Ball Wide", "Line Between Wickets"], "answer": 1 },
      { "question": "Who is known as the God of Cricket?", "options": ["Virat Kohli", "Brian Lara", "Ricky Ponting", "Sachin Tendulkar"], "answer": 3 },
      { "question": "How many overs per side in a T20 match?", "options": ["10", "20", "40", "50"], "answer": 1 },
      { "question": "Which format is the longest?", "options": ["T20", "ODI", "Test", "The Hundred"], "answer": 2 },
      { "question": "What color ball is used in Test cricket?", "options": ["White", "Pink", "Red", "Orange"], "answer": 2 },
      { "question": "Which country hosts the IPL?", "options": ["Australia", "England", "India", "South Africa"], "answer": 2 },
      { "question": "How many runs for a no-ball?", "options": ["0", "1", "2", "Depends"], "answer": 1 },
      { "question": "Who can be out for hit wicket?", "options": ["Batsman", "Bowler", "Fielder", "Umpire"], "answer": 0 }
    ],
    [
      { "question": "What does ODI stand for?", "options": ["One Day International", "Official Domestic International", "One Day Inning", "Open Day International"], "answer": 0 },
      { "question": "How many stumps are there?", "options": ["2", "3", "4", "5"], "answer": 1 },
      { "question": "Which country won T20 WC 2022?", "options": ["India", "England", "Pakistan", "Australia"], "answer": 1 },
      { "question": "What is a maiden over?", "options": ["6 runs", "No runs conceded", "All dots", "Wicket over"], "answer": 1 },
      { "question": "Who wears jersey no. 7 (India)?", "options": ["Kohli", "Rohit", "Dhoni", "Yuvraj"], "answer": 2 },
      { "question": "Which ground is called Home of Cricket?", "options": ["MCG", "Eden Gardens", "Lord’s", "SCG"], "answer": 2 },
      { "question": "What is powerplay?", "options": ["Free hit", "Fielding restriction", "Fast bowling", "Batting bonus"], "answer": 1 },
      { "question": "Which role uses gloves?", "options": ["Bowler", "Fielder", "Wicketkeeper", "Captain"], "answer": 2 },
      { "question": "How many runs is a boundary?", "options": ["2", "3", "4", "6"], "answer": 2 },
      { "question": "What is a yorker?", "options": ["Short ball", "Full toss", "Full-length delivery", "Bouncer"], "answer": 2 }
    ],
    [
      { "question": "Who leads the fielding side?", "options": ["Coach", "Vice-captain", "Captain", "Umpire"], "answer": 2 },
      { "question": "What happens on a free hit?", "options": ["Any out allowed", "No run", "Only run out allowed", "Game stops"], "answer": 2 },
      { "question": "What is Duckworth–Lewis used for?", "options": ["Scoring", "Rain rule", "Fielding rule", "Bowling rule"], "answer": 1 },
      { "question": "Which country invented cricket?", "options": ["India", "Australia", "England", "South Africa"], "answer": 2 },
      { "question": "What is a hat-trick?", "options": ["3 sixes", "3 wickets in 3 balls", "3 maidens", "3 catches"], "answer": 1 },
      { "question": "How many umpires on field?", "options": ["1", "2", "3", "4"], "answer": 1 },
      { "question": "Which shot goes over slips?", "options": ["Pull", "Cut", "Cover drive", "Upper cut"], "answer": 3 },
      { "question": "Which format has pink ball?", "options": ["ODI", "Test", "T20", "The Hundred"], "answer": 1 },
      { "question": "What is the max overs in ODI?", "options": ["40", "50", "60", "20"], "answer": 1 },
      { "question": "What does DRS stand for?", "options": ["Decision Review System", "Digital Replay System", "Direct Run System", "Decision Rule Set"], "answer": 0 }
    ]
  ],

"Football": [
  [
    { "question": "How many players are on the field for one football team?", "options": ["9", "10", "11", "12"], "answer": 2 },
    { "question": "How long is a standard football match?", "options": ["60 minutes", "70 minutes", "90 minutes", "100 minutes"], "answer": 2 },
    { "question": "Which country won the FIFA World Cup 2018?", "options": ["Brazil", "Germany", "France", "Argentina"], "answer": 2 },
    { "question": "What position is primarily responsible for scoring goals?", "options": ["Defender", "Goalkeeper", "Midfielder", "Forward"], "answer": 3 },
    { "question": "What card means a player is sent off?", "options": ["Yellow", "Red", "Green", "Blue"], "answer": 1 },
    { "question": "Which body governs world football?", "options": ["UEFA", "FIFA", "AFC", "IOC"], "answer": 1 },
    { "question": "What is awarded for a foul inside the penalty box?", "options": ["Free kick", "Corner kick", "Penalty kick", "Throw-in"], "answer": 2 },
    { "question": "Which part of the body cannot touch the ball?", "options": ["Head", "Chest", "Foot", "Hand"], "answer": 3 },
    { "question": "What restarts play after the ball crosses the sideline?", "options": ["Goal kick", "Corner kick", "Throw-in", "Free kick"], "answer": 2 },
    { "question": "How many referees are on the field during a match?", "options": ["1", "2", "3", "4"], "answer": 2 }
  ],
  [
    { "question": "Which player is known as CR7?", "options": ["Lionel Messi", "Cristiano Ronaldo", "Neymar", "Mbappe"], "answer": 1 },
    { "question": "Which country hosts the Premier League?", "options": ["Spain", "Italy", "England", "Germany"], "answer": 2 },
    { "question": "Which club has won the most UEFA Champions League titles?", "options": ["Barcelona", "AC Milan", "Bayern Munich", "Real Madrid"], "answer": 3 },
    { "question": "What is the maximum number of substitutions allowed (regular time)?", "options": ["3", "4", "5", "6"], "answer": 2 },
    { "question": "What is the term for scoring three goals in a match?", "options": ["Triple", "Hat-trick", "Treble", "Clean sheet"], "answer": 1 },
    { "question": "Which position usually wears gloves?", "options": ["Defender", "Forward", "Goalkeeper", "Midfielder"], "answer": 2 },
    { "question": "Which country won the FIFA World Cup 2022?", "options": ["France", "Argentina", "Brazil", "Germany"], "answer": 1 },
    { "question": "What is a clean sheet?", "options": ["No fouls", "No goals conceded", "No cards", "No substitutions"], "answer": 1 },
    { "question": "Which part of the goal must the ball cross to score?", "options": ["Goal line", "Penalty box", "Crossbar", "Net"], "answer": 0 },
    { "question": "How many halves are played in a football match?", "options": ["1", "2", "3", "4"], "answer": 1 }
  ],
  [
    { "question": "Which tournament is played every four years?", "options": ["Champions League", "Europa League", "World Cup", "Copa America"], "answer": 2 },
    { "question": "What is VAR used for?", "options": ["Training", "Video review", "Offside line", "Timekeeping"], "answer": 1 },
    { "question": "Which country won the first FIFA World Cup?", "options": ["Brazil", "Uruguay", "Italy", "Argentina"], "answer": 1 },
    { "question": "What happens after a draw in knockout matches?", "options": ["Replay", "Extra time", "Points shared", "Match canceled"], "answer": 1 },
    { "question": "Which position usually starts play at kickoff?", "options": ["Goalkeeper", "Defender", "Midfielder", "Forward"], "answer": 3 },
    { "question": "What is offside?", "options": ["Foul play", "Wrong throw", "Illegal position", "Handball"], "answer": 2 },
    { "question": "Which card is a warning?", "options": ["Red", "Yellow", "Green", "Blue"], "answer": 1 },
    { "question": "Which league is known as La Liga?", "options": ["England", "Italy", "Germany", "Spain"], "answer": 3 },
    { "question": "What is awarded after a defensive foul outside the box?", "options": ["Penalty", "Throw-in", "Free kick", "Corner kick"], "answer": 2 },
    { "question": "Which position links defense and attack?", "options": ["Goalkeeper", "Defender", "Midfielder", "Forward"], "answer": 2 }
  ]
],

"Geography": [
  [
    { "question": "What is the capital of India?", "options": ["Mumbai", "New Delhi", "Chennai", "Kolkata"], "answer": 1 },
    { "question": "Which is the largest continent by area?", "options": ["Africa", "Asia", "Europe", "Antarctica"], "answer": 1 },
    { "question": "Which ocean is the largest?", "options": ["Atlantic", "Indian", "Pacific", "Arctic"], "answer": 2 },
    { "question": "Which country has the largest population (as of 2024)?", "options": ["China", "USA", "India", "Russia"], "answer": 2 },
    { "question": "Mount Everest is located in which mountain range?", "options": ["Andes", "Alps", "Rockies", "Himalayas"], "answer": 3 },
    { "question": "Which river is the longest in the world?", "options": ["Amazon", "Nile", "Yangtze", "Mississippi"], "answer": 1 },
    { "question": "Which desert is the largest hot desert?", "options": ["Gobi", "Sahara", "Kalahari", "Thar"], "answer": 1 },
    { "question": "Which country is known as the Land of the Rising Sun?", "options": ["China", "Japan", "Thailand", "South Korea"], "answer": 1 },
    { "question": "Which continent has the most countries?", "options": ["Asia", "Africa", "Europe", "South America"], "answer": 1 },
    { "question": "Which line divides the Earth into Northern and Southern Hemispheres?", "options": ["Prime Meridian", "Equator", "Tropic of Cancer", "Arctic Circle"], "answer": 1 }
  ],
  [
    { "question": "What is the capital of Australia?", "options": ["Sydney", "Melbourne", "Canberra", "Perth"], "answer": 2 },
    { "question": "Which is the smallest continent?", "options": ["Europe", "Australia", "Antarctica", "South America"], "answer": 1 },
    { "question": "Which country has the longest coastline?", "options": ["USA", "Australia", "Canada", "Russia"], "answer": 2 },
    { "question": "Which mountain is the highest in the world?", "options": ["K2", "Kangchenjunga", "Mount Everest", "Makalu"], "answer": 2 },
    { "question": "Which sea lies between Europe and Africa?", "options": ["Black Sea", "Red Sea", "Mediterranean Sea", "Arabian Sea"], "answer": 2 },
    { "question": "Which river flows through Egypt?", "options": ["Amazon", "Nile", "Tigris", "Euphrates"], "answer": 1 },
    { "question": "Which country is both in Europe and Asia?", "options": ["Greece", "Turkey", "Italy", "Spain"], "answer": 1 },
    { "question": "Which latitude passes through the center of India?", "options": ["Equator", "Tropic of Cancer", "Tropic of Capricorn", "Arctic Circle"], "answer": 1 },
    { "question": "Which ocean lies on the east coast of India?", "options": ["Indian Ocean", "Pacific Ocean", "Arabian Sea", "Bay of Bengal"], "answer": 3 },
    { "question": "Which country is known as the Land of Thousand Lakes?", "options": ["Norway", "Finland", "Sweden", "Canada"], "answer": 1 }
  ],
  [
    { "question": "Which is the largest country by area?", "options": ["China", "USA", "Canada", "Russia"], "answer": 3 },
    { "question": "Which continent is completely covered by ice?", "options": ["Europe", "Asia", "Antarctica", "Australia"], "answer": 2 },
    { "question": "What is the capital of Japan?", "options": ["Kyoto", "Osaka", "Tokyo", "Hiroshima"], "answer": 2 },
    { "question": "Which river flows through London?", "options": ["Seine", "Rhine", "Thames", "Danube"], "answer": 2 },
    { "question": "Which country has the most time zones?", "options": ["Russia", "USA", "France", "China"], "answer": 2 },
    { "question": "Which is the deepest ocean?", "options": ["Atlantic", "Indian", "Arctic", "Pacific"], "answer": 3 },
    { "question": "Which plateau is the highest in the world?", "options": ["Deccan Plateau", "Tibetan Plateau", "Brazilian Plateau", "Iranian Plateau"], "answer": 1 },
    { "question": "Which country does the Amazon rainforest mainly lie in?", "options": ["Colombia", "Peru", "Brazil", "Venezuela"], "answer": 2 },
    { "question": "Which strait separates India and Sri Lanka?", "options": ["Malacca Strait", "Palk Strait", "Hormuz Strait", "Bering Strait"], "answer": 1 },
    { "question": "Which continent has the Sahara Desert?", "options": ["Asia", "Australia", "Africa", "South America"], "answer": 2 }
  ]
],

"Current Affairs": [
  [
    { "question": "Who is the President of India as of 2025?", "options": ["Ram Nath Kovind", "Droupadi Murmu", "Narendra Modi", "Amit Shah"], "answer": 1 },
    { "question": "Who is the Prime Minister of India as of 2025?", "options": ["Rahul Gandhi", "Narendra Modi", "Amit Shah", "Arvind Kejriwal"], "answer": 1 },
    { "question": "Which country hosted the G20 Summit in 2023?", "options": ["Indonesia", "India", "Brazil", "USA"], "answer": 1 },
    { "question": "Which organization launched the Chandrayaan missions?", "options": ["NASA", "ESA", "ISRO", "Roscosmos"], "answer": 2 },
    { "question": "Which country exited the European Union in 2020?", "options": ["France", "Germany", "Italy", "United Kingdom"], "answer": 3 },
    { "question": "What is the currency of Japan?", "options": ["Won", "Yen", "Dollar", "Euro"], "answer": 1 },
    { "question": "Which country has the largest population as of 2024?", "options": ["China", "USA", "India", "Indonesia"], "answer": 2 },
    { "question": "Which Indian city hosted the ICC Cricket World Cup Final 2023?", "options": ["Mumbai", "Ahmedabad", "Delhi", "Kolkata"], "answer": 1 },
    { "question": "Which global body manages the Olympic Games?", "options": ["FIFA", "IOC", "UNESCO", "WHO"], "answer": 1 },
    { "question": "Which country successfully landed Chandrayaan-3 on the Moon?", "options": ["USA", "Russia", "China", "India"], "answer": 3 }
  ],
  [
    { "question": "Who is the Secretary-General of the United Nations (as of 2025)?", "options": ["Ban Ki-moon", "Antonio Guterres", "Tedros Ghebreyesus", "Christine Lagarde"], "answer": 1 },
    { "question": "Which country will host the FIFA World Cup 2026?", "options": ["Qatar", "USA", "Canada & Mexico", "USA, Canada & Mexico"], "answer": 3 },
    { "question": "What is the name of India’s first solar mission?", "options": ["Surya-1", "Aditya-L1", "Chandrayaan-2", "Gaganyaan"], "answer": 1 },
    { "question": "Which country is the largest exporter of crude oil?", "options": ["USA", "Saudi Arabia", "Russia", "Iran"], "answer": 1 },
    { "question": "Which Indian state launched the Uniform Civil Code in 2024?", "options": ["Uttar Pradesh", "Gujarat", "Uttarakhand", "Madhya Pradesh"], "answer": 2 },
    { "question": "Which organization releases the World Happiness Report?", "options": ["WHO", "UN", "IMF", "World Bank"], "answer": 1 },
    { "question": "Which country became the newest member of BRICS in 2024?", "options": ["Argentina", "Saudi Arabia", "Iran", "Egypt"], "answer": 2 },
    { "question": "Which Indian mission aims to send humans to space?", "options": ["Chandrayaan", "Aditya-L1", "Gaganyaan", "Mangalyaan"], "answer": 2 },
    { "question": "Which global event focuses on climate change discussions?", "options": ["G20", "COP Summit", "BRICS", "SAARC"], "answer": 1 },
    { "question": "Which country is hosting the Summer Olympics 2024?", "options": ["Tokyo", "Paris", "Los Angeles", "London"], "answer": 1 }
  ],
  [
    { "question": "Who is the Chief Justice of India as of early 2025?", "options": ["DY Chandrachud", "NV Ramana", "UU Lalit", "Ranjan Gogoi"], "answer": 0 },
    { "question": "Which Indian city launched the first underwater metro line in 2024?", "options": ["Mumbai", "Kolkata", "Chennai", "Delhi"], "answer": 1 },
    { "question": "Which country is the chair of G20 in 2024?", "options": ["India", "Brazil", "South Africa", "USA"], "answer": 1 },
    { "question": "Which organization regulates nuclear energy globally?", "options": ["UNICEF", "IAEA", "WHO", "WTO"], "answer": 1 },
    { "question": "Which Indian state topped renewable energy production in 2024?", "options": ["Tamil Nadu", "Gujarat", "Rajasthan", "Maharashtra"], "answer": 2 },
    { "question": "Which country is the world’s largest democracy?", "options": ["USA", "India", "Brazil", "Indonesia"], "answer": 1 },
    { "question": "Which global bank releases the World Development Report?", "options": ["IMF", "ADB", "World Bank", "RBI"], "answer": 2 },
    { "question": "Which Indian scheme focuses on digital payments?", "options": ["Make in India", "UPI", "Digital India", "Startup India"], "answer": 1 },
    { "question": "Which country launched the James Webb Space Telescope?", "options": ["USA", "Russia", "China", "Japan"], "answer": 0 },
    { "question": "Which Indian mission focuses on clean river initiatives?", "options": ["Swachh Bharat", "Namami Gange", "Jal Jeevan", "AMRUT"], "answer": 1 }
  ]
],

"Maths": [
  [
    { "question": "What is 12 × 8?", "options": ["96", "88", "84", "108"], "answer": 0 },
    { "question": "What is the square root of 81?", "options": ["7", "8", "9", "10"], "answer": 2 },
    { "question": "What is 15% of 200?", "options": ["20", "25", "30", "35"], "answer": 2 },
    { "question": "What is 100 ÷ 4?", "options": ["20", "25", "30", "40"], "answer": 1 },
    { "question": "What is 7²?", "options": ["14", "21", "49", "56"], "answer": 2 },
    { "question": "What is the value of π (approx)?", "options": ["2.14", "3.14", "3.41", "4.13"], "answer": 1 },
    { "question": "What is 45 + 55?", "options": ["90", "95", "100", "110"], "answer": 2 },
    { "question": "What is 9 × 6?", "options": ["45", "48", "54", "56"], "answer": 2 },
    { "question": "What is half of 50?", "options": ["20", "25", "30", "40"], "answer": 1 },
    { "question": "What is 3³?", "options": ["6", "9", "27", "81"], "answer": 2 }
  ],
  [
    { "question": "What is 144 ÷ 12?", "options": ["10", "11", "12", "14"], "answer": 2 },
    { "question": "What is the perimeter of a square with side 5?", "options": ["10", "15", "20", "25"], "answer": 2 },
    { "question": "What is 18 − 7?", "options": ["9", "10", "11", "12"], "answer": 2 },
    { "question": "What is 20% of 150?", "options": ["25", "30", "35", "40"], "answer": 1 },
    { "question": "What is the cube of 4?", "options": ["16", "32", "48", "64"], "answer": 3 },
    { "question": "What is the LCM of 2 and 3?", "options": ["2", "3", "5", "6"], "answer": 3 },
    { "question": "What is 11 × 11?", "options": ["110", "121", "111", "131"], "answer": 1 },
    { "question": "What is the area of a rectangle (5 × 4)?", "options": ["9", "18", "20", "25"], "answer": 2 },
    { "question": "What is 1 km in meters?", "options": ["100", "500", "1000", "1500"], "answer": 2 },
    { "question": "What is 64 ÷ 8?", "options": ["6", "7", "8", "9"], "answer": 2 }
  ],
  [
    { "question": "What is the smallest prime number?", "options": ["0", "1", "2", "3"], "answer": 2 },
    { "question": "What is 5! (5 factorial)?", "options": ["60", "100", "120", "240"], "answer": 2 },
    { "question": "What is the average of 2, 4, and 6?", "options": ["3", "4", "5", "6"], "answer": 1 },
    { "question": "What is 30 ÷ 5?", "options": ["5", "6", "7", "8"], "answer": 1 },
    { "question": "What is the sum of angles in a triangle?", "options": ["90°", "120°", "180°", "360°"], "answer": 2 },
    { "question": "What is 8²?", "options": ["16", "32", "64", "128"], "answer": 2 },
    { "question": "What is 25% of 80?", "options": ["15", "20", "25", "30"], "answer": 1 },
    { "question": "Which number is even?", "options": ["7", "11", "13", "14"], "answer": 3 },
    { "question": "What is 50 − 19?", "options": ["29", "30", "31", "32"], "answer": 2 },
    { "question": "What is the value of 2³?", "options": ["4", "6", "8", "16"], "answer": 2 }
  ]
]
};


//flags

let count=0;
let valid=null;
let seconds=20;
let timer;
let score;
let temp;
let s=0;
let a;
let category;
let highscore=0;

// html tags


let main=document.getElementById("Main");


// functions



function homepage(){
    main.className = "page-home";
    seconds=20;
    clearInterval(valid);
    valid=null;
    main.innerHTML=`
    <h1>Ghosty's Quiz</h1><br>
    <p id="testy">Test your knowledge on Various Categories</p><br>
    <button id="cricket">Cricket</button><br><br>
    <button id="football">Football</button><br><br>
    <button id="geography">Geography</button><br><br>
    <button id="current">Current Affairs</button><br><br>
    <button id="maths">Maths</button><br>
    `
    let cricket=document.getElementById("cricket");
    cricket.addEventListener("click",function(){
    category="Cricket";    
    defaultpage(category);
});
    let football=document.getElementById("football");
    football.addEventListener("click",function(){
    category="Football";
    defaultpage(category);
});
    let geography=document.getElementById("geography");
    
    geography.addEventListener("click",function(){
    category="Geography";
    defaultpage(category);
});
    let current=document.getElementById("current");
    current.addEventListener("click",function(){
    category="Current Affairs";
    defaultpage(category);
});
    let maths=document.getElementById("maths");
    
    maths.addEventListener("click",function(){
    category="Maths";
    defaultpage(category);
});
};

function getRandomIntInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min; 
};

function defaultpage(k){
    main.className = "page-default";
    seconds=20;
    clearInterval(valid);
    valid=null;
    s=0;
    count=0;
    main.innerHTML=
    `
    <button id="home">🏠</button><br><br><br>
    <p id="msg1">Test Your ${k} Knowledge by taking a quiz</p><br>
    <button id="start">▶</button>
    `
    let num=getRandomIntInclusive(0,2);
    data=questionbank[category][num];
    let home=document.getElementById("home");
    home.addEventListener("click",function(){
    homepage()});
    let start=document.getElementById("start");
    start.addEventListener("click",function(){
    questionrender();
});
};

function updatetimer(){
    seconds--;
    timer.textContent=seconds;
    if(seconds<=0){
        clearInterval(valid);
        valid=null;
        setTimeout(() => {
        questionrender();
    }, 500)
    }
};

function resultpage(){
    main.className = "page-result";
    seconds=20;
    clearInterval(valid);
    valid=null;
    main.innerHTML=
    `
<div class="top-bar">
  <button id="home">🏠</button>
  <p id="score">Score: ${s}</p>
  <button id="retry">🔄</button>
</div>
    <p id="highscore"></p>
    `
    if(s>highscore){
        highscore=s;
    };
    let highscorel=document.getElementById("highscore");
    highscorel.textContent=`Highscore: ${highscore}`;
    let home=document.getElementById("home");
    home.addEventListener("click",function(){
    homepage()});
    let retry=document.getElementById("retry");
    retry.addEventListener("click",function(){
    defaultpage(category)});

}


function questionrender(){
    main.className = "page-question";
    if(count==10){
        resultpage();
        return;
    }
    seconds=20;
    clearInterval(valid);
    valid=null;
    main.innerHTML=
`<div class="top-bar">
  <button id="home">🏠</button>
  <p id="score">Score: ${s}</p>
  <button id="retry">🔄</button>
</div>
<br>
<div class="meta-bar">
  <p id="Question">${count+1}/10</p>
  <p id="Timer">20</p>
</div>
    <p id="question"></p>
    <br>
    <input type="radio" name="answer" value=0>
    <span id="option_1"></span><br>
    <br>
    <input type="radio" name="answer" value=1>
    <span id="option_2"></span><br>
    <br>
    <input type="radio" name="answer" value=2>
    <span id="option_3"></span><br>
    <br>
    <input type="radio" name="answer" value=3>
    <span id="option_4"></span><br>
    `;
    timer=document.getElementById("Timer");
    valid=setInterval(() => { 

    updatetimer()    
    }, 1000);
    let home=document.getElementById("home");
    home.addEventListener("click",function(){
    homepage()});
    let retry=document.getElementById("retry");
    retry.addEventListener("click",function(){
    defaultpage(category)});
    let question=document.getElementById("question");
    question.textContent=data[count].question;
    let option_1=document.getElementById("option_1");
    option_1.textContent=data[count].options[0];
    let option_2=document.getElementById("option_2");
    option_2.textContent=data[count].options[1];
    let option_3=document.getElementById("option_3");
    option_3.textContent=data[count].options[2];
    let option_4=document.getElementById("option_4");
    option_4.textContent=data[count].options[3];
    count++;

    score=document.getElementById("score");
    
    const radios = document.querySelectorAll('input[name="answer"]');

    radios.forEach(radio => {
    radio.addEventListener("click", () => {
    temp=0;
    if (Number(radio.value)==data[count-1].answer){
    temp=Math.max(0, Math.min(5, Math.floor((seconds - 1) / 4) + 1))+5;
    s+=temp;
    }
    questionrender();
    });
  });
};


// main program

homepage();  

  
