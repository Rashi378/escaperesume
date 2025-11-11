const screen = document.getElementById('screen');

const levels = [
  {
    title: "Escape School!",
    description: "Find the locker with your exam key.",
    achievement: "Completed ICSE Schooling (2021) from St. FRANCIS SCHOOL,SHAMLI",
    puzzle: schoolLevel
  },
  
  {
    title: "Graduation Day!",
    description: "Assemble your degree certificate.",
    achievement: "B.Sc. Electronics (2024) from RAJDHANI COLLEGE, DELHI UNIVERSITY",
    puzzle: collegeLevel
  },
  {
    title: "Choreography Challenge",
    description: "Remember and repeat the dance moves.",
    achievement: "Choreographer - DELHI DANCE CIRCUIT, Delhi University, STYLES- WAACKING AND VOGUING",
    puzzle: choreographyLevel
    
  },
  // other levels...
  // ...future levels
];

levels.push({
  title: "UPSC Puzzle",
  description: "Choose the best study resource for Government preparation.",
  achievement: "Strong Analytical and Preparation Skills",
  puzzle: upscLevel
});

levels.push({
  title: "Creativity Burst",
  description: "Pick the most creative graphic.",
  achievement: "Creative Direction & Motion Graphics",
  puzzle: creativityLevel
});


levels.push({
  title: "Team Escape",
  description: "Click team members in the right order to unlock the door.",
  achievement: "Team Collaboration and Management Skills",
  puzzle: teamLevel
});

levels.push({
  title: "Maze Escape",
  description: "Navigate the complex maze to reach your full resume.",
  achievement: "Master Navigator of My Career Path",
  puzzle: mazeLevel
});
//const levels = [
  // Level 1 here as before
//];

function startLevel(n) {
  currentLevel = n;
  const lvl = levels[n];
  document.getElementById('screen').innerHTML = `<h2>${lvl.title}</h2><p>${lvl.description}</p><div id="level-area"></div>`;
  lvl.puzzle(() => levelComplete(lvl.achievement));
}

function showStartScreen() {
  screen.innerHTML = `
    <img src="assets/ui/escap-logo.png" id="logo-img" alt="ESCAP Logo"/>
    <h1>ESCAP.</h1>
    <p>
      Welcome to <b>Vidhi's gamified resume</b>!<br>
      Each puzzle is an achievement that you can experience.<br>
      <br>
      <b>How to play:</b> Solve fun, short puzzles one after another.<br>
      Each level is inspired by a real achievement or journey.<br>
    </p>
    <button onclick="startLevel(0)">Start the Escape</button>
    <div style="font-size: 10px; margin-top:20px;">Art & Resume © Vidhi </div>
  `;
}


function schoolLevel(onDone) {
  const nLockers = 5;
  const correct = Math.floor(Math.random() * nLockers);
  let html = "<p class='level-instructions'>One locker hides your <img src='assets/school/key.png' style='vertical-align:middle;width:22px;height:22px;' alt='key'/> exam key.<br>Click a locker to find it!</p><div class='lockers-row'>";
  for (let i = 0; i < nLockers; ++i) {
    html += `
      <img 
        src="assets/school/locker${i+1}.png" 
        class="locker-img" 
        id="locker-${i}" 
        alt="Locker ${i+1}" 
        tabIndex="0"
        style="margin:8px; width:64px; height:64px; cursor:pointer; image-rendering:pixelated;"
        onclick="checkLocker(${i}, ${correct})"
        onkeypress="if(event.key==='Enter'){checkLocker(${i}, ${correct})}"
      />`;
  }
  html += "</div><div id='locker-message' style='margin-top:20px;font-size:1em;'></div>";
  document.getElementById('level-area').innerHTML = html;

  // Enable sound if present
  const snd = new Audio('assets/school/unlock.mp3');

  window.checkLocker = (i, correct) => {
    let message = ""; let found = false;
    if (i === correct) {
      message = `<span style="color:#ffdf47;">You found the key!</span> <img src='assets/school/key.png' style='vertical-align:middle;width:22px;' alt='key'/>`;
      found = true;
      try { snd.play(); } catch(e){}  // ignore if sound missing
      setTimeout(() => onDone(), 1000);
    } else {
      message = `<span style="color:#f47;">Empty locker, try again!</span>`;
      try { snd.play(); } catch(e){}
    }
    document.getElementById('locker-message').innerHTML = message;
    // Optional disable on found
    if(found)
      for(let j=0;j<nLockers;j++) document.getElementById(`locker-${j}`).onclick = null;
  };
}


function collegeLevel(onDone) {
  const container = document.getElementById('level-area');
  container.innerHTML = `
    <p class='level-instructions'>Tap a piece below to select, then tap a box above to place it.</p>
    <div id="puzzle-frame" style="width:280px; height:280px; border: 4px solid #ffe66d; margin:auto; display: grid; grid-template-columns: repeat(2, 1fr); grid-gap: 12px; padding: 12px; border-radius: 12px;">
      <div id="drop1" class="dropzone"></div>
      <div id="drop2" class="dropzone"></div>
      <div id="drop3" class="dropzone"></div>
      <div id="drop4" class="dropzone"></div>
    </div>
    <div id="puzzle-pieces" style="width:280px; margin:20px auto; display: grid; grid-template-columns: repeat(2, 1fr); grid-gap: 12px;"></div>
    <div id="status-msg" style="text-align:center; margin-top:20px; font-weight:bold;"></div>
  `;

  const piecesContainer = document.getElementById('puzzle-pieces');
  const dropZones = ['drop1', 'drop2', 'drop3', 'drop4'];
  const pieceNames = ['degree-piece1.png', 'degree-piece2.png', 'degree-piece3.png', 'degree-piece4.png'];

  // Shuffle initial order of pieces
  const shuffledPieces = pieceNames.slice().sort(() => Math.random() - 0.5);

  let selectedPiece = null;

  shuffledPieces.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = `assets/college/${src}`;
    img.id = `piece${i + 1}`;
    img.classList.add('draggable');
    img.style.width = '120px';
    img.style.height = '120px';
    img.style.borderRadius = '8px';
    img.style.border = '2px solid #ffe66d';
    img.style.boxShadow = '0 0 6px #ffda6d';
    img.style.cursor = 'pointer';
    img.style.margin = 'auto';
    img.onclick = () => {
      // highlight selected
      document.querySelectorAll('.draggable').forEach(p => p.style.outline = '');
      img.style.outline = '3px solid #4cff3d';
      selectedPiece = img;
    };
    piecesContainer.appendChild(img);
  });

  dropZones.forEach((dropId, idx) => {
    const dz = document.getElementById(dropId);
    dz.style.width = '120px';
    dz.style.height = '120px';
    dz.style.border = '2px dashed #aaa';
    dz.style.backgroundColor = '#222';
    dz.style.borderRadius = '8px';
    dz.style.display = 'flex';
    dz.style.alignItems = 'center';
    dz.style.justifyContent = 'center';
    dz.style.margin = 'auto';
    dz.style.cursor = 'pointer';
    // Zone tap handler
    dz.onclick = function () {
      if (selectedPiece) {
        // Only place if empty, or swap
        if (!dz.firstChild) {
          dz.appendChild(selectedPiece);
        } else {
          // place selected piece back to pool, place selected here
          piecesContainer.appendChild(dz.firstChild);
          dz.appendChild(selectedPiece);
        }
        selectedPiece.style.outline = '';
        selectedPiece = null;
        checkPuzzleComplete();
      }
    };
  });

  function checkPuzzleComplete() {
    for (let i = 0; i < dropZones.length; i++) {
      const dz = document.getElementById(dropZones[i]);
      if (!dz.firstChild) return;
      if (!dz.firstChild.src.includes(pieceNames[i])) return;
    }
    document.getElementById('status-msg').textContent = "Well done! Degree assembled!";
    document.getElementById('status-msg').style.color = "#4cff3d";
    setTimeout(onDone, 1500);
  }
}


function choreographyLevel(onDone) {
  const container = document.getElementById('level-area');
  container.innerHTML = `
    <p class='level-instructions'>Watch the sequence of dance moves and repeat them.<br>Tap the moves in the correct order!</p>
    <div id="dance-board" style="display:flex; justify-content:center; gap:20px; margin-top:20px;"></div>
    <div id="status-msg" style="text-align:center; margin-top:20px; font-weight:bold;"></div>
  `;

  const danceBoard = document.getElementById('dance-board');
  const statusMsg = document.getElementById('status-msg');

  const moves = ['pose1.png', 'pose2.png', 'pose3.png', 'pose4.png'];
  let sequence = [];
  let playerSequence = [];
  let round = 0;

  // Create dance move buttons
  moves.forEach((move, index) => {
    const btn = document.createElement('img');
    btn.src = `assets/choreo/${move}`;
    btn.classList.add('dance-move');
    btn.style.width = '80px';
    btn.style.height = '80px';
    btn.style.borderRadius = '12px';
    btn.style.cursor = 'pointer';
    btn.style.border = '2px solid #eee';
    btn.style.transition = 'transform 0.2s ease';
    btn.dataset.index = index;

    btn.onclick = () => {
      if (!acceptingInput) return;
      btn.style.transform = 'scale(1.1)';
      setTimeout(() => btn.style.transform = 'scale(1)', 200);
      playerSequence.push(index);
      checkPlayerMove();
    };

    danceBoard.appendChild(btn);
  });

  let acceptingInput = false;

  // Start the game
  nextRound();

  function nextRound() {
     round++;
  statusMsg.textContent = `Round ${round}: Get ready...`;
  playerSequence = [];

  // Add a random move to sequence
  sequence.push(Math.floor(Math.random() * moves.length));

  // --- Countdown before showing sequence ---
  let countdownNum = 3; // 3-second countdown
  statusMsg.textContent = `Round ${round}: ${countdownNum}`;
  const countdownInterval = setInterval(() => {
    countdownNum--;
    if (countdownNum > 0) {
      statusMsg.textContent = `Round ${round}: ${countdownNum}`;
    } else {
      clearInterval(countdownInterval);
      statusMsg.textContent = `Round ${round}: Watch the moves`;
      playSequence(0); // Start showing the sequence after countdown
    }
  }, 1000);
}

  function playSequence(i) {
    if (i >= sequence.length) {
      statusMsg.textContent = `Your turn: Repeat the sequence`;
      acceptingInput = true;
      return;
    }
    acceptingInput = false;
    const btns = document.getElementsByClassName('dance-move');
    const idx = sequence[i];
    const btn = btns[idx];

    // Highlight button
    btn.style.filter = 'brightness(1.5)';
    setTimeout(() => {
      btn.style.filter = 'brightness(1)';
      setTimeout(() => playSequence(i + 1), 400);
    }, 700);
  }

  function checkPlayerMove() {
    const currentIndex = playerSequence.length - 1;

    if (playerSequence[currentIndex] !== sequence[currentIndex]) {
      // Wrong move
      statusMsg.textContent = "Oops! Wrong move. Try again.";
      acceptingInput = false;
      playerSequence = [];
      // Replay sequence after pause
      setTimeout(() => {
        statusMsg.textContent = `Watch the moves`;
        playSequence(0);
      }, 1500);
      return;
    }

    // Check if sequence complete
    if (playerSequence.length === sequence.length) {
      // Level complete if 5 rounds done, else next round
      if (round >= 5) {
        statusMsg.textContent = "Great job! You've completed the challenge!";
        acceptingInput = false;
        setTimeout(() => onDone(), 1200);
      } else {
        acceptingInput = false;
        statusMsg.textContent = "Nice! Next round...";
        setTimeout(nextRound, 1000);
      }
    }
  }
}

function upscLevel(onDone) {
  const container = document.getElementById('level-area');
  container.innerHTML = `
    <p class='level-instructions'>Select the best study resource for UPSC preparation.</p>
    <h3>Question: Which resource is most recommended for current affairs preparation?</h3>
    <div id="options" style="display:flex; flex-direction:column; gap:16px; margin-top:20px;"></div>
    <div id="feedback" style="margin-top:20px; font-weight:bold; min-height:24px;"></div>
  `;

  const optionsDiv = document.getElementById('options');
  const feedback = document.getElementById('feedback');

  const options = [
    { id: 1, text: "NCERT textbooks", correct: false },
    { id: 2, text: "Newspapers like 'The Hindu'", correct: true },
    { id: 3, text: "Novels and fiction books", correct: false },
  ];

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.textContent = opt.text;
    btn.style.padding = '10px';
    btn.style.fontSize = '1rem';
    btn.style.borderRadius = '8px';
    btn.style.border = 'none';
    btn.style.cursor = 'pointer';
    btn.style.backgroundColor = '#ffe66d';
    btn.style.color = '#222';
    btn.onclick = () => {
      if (opt.correct) {
        feedback.style.color = '#4cff3d';
        feedback.textContent = "Correct! Newspapers are a top resource for current affairs.";
        setTimeout(() => onDone(), 1500);
      } else {
        feedback.style.color = '#f44';
        feedback.textContent = "Not quite. Try again!";
      }
    };
    optionsDiv.appendChild(btn);
  });
}

function creativityLevel(onDone) {
  const container = document.getElementById('level-area');
  container.innerHTML = `
    <p class='level-instructions'>Which of these graphics looks the most creative?</p>
    <div id="creativity-options" style="display: flex; justify-content: center; gap: 20px; margin-top: 22px;"></div>
    <div id="feedback" style="margin-top: 20px; text-align: center; font-weight: bold; min-height: 24px;"></div>
  `;

  const optionsDiv = document.getElementById('creativity-options');
  const feedback = document.getElementById('feedback');

  const options = [
    { img: 'plain.png', correct: false, label: "Plain" },
    { img: 'shape.png', correct: false, label: "Shape" },
    { img: 'creative.png', correct: true, label: "Creative!" }
  ];

  // Shuffle for randomness
  options.sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement('div');
    btn.style.border = '2px solid #ffe66d';
    btn.style.borderRadius = '12px';
    btn.style.cursor = 'pointer';
    btn.style.background = '#222';
    btn.style.padding = '8px';
    btn.style.boxShadow = '0 0 6px #ffc96880';
    btn.style.width = '96px';
    btn.style.textAlign = 'center';
    btn.innerHTML = `<img src="assets/creativity/${opt.img}" alt="${opt.label}" style="width:80px; height:80px; border-radius:8px;"/><br/><span style="font-size:13px;">${opt.label}</span>`;
    btn.onclick = () => {
      if (opt.correct) {
        feedback.style.color = '#4cff3d';
        feedback.textContent = "Correct! You have an eye for creativity!";
        setTimeout(() => onDone(), 1400);
      } else {
        feedback.style.color = '#f44';
        feedback.textContent = "Try again! Look for the most creative option.";
      }
    };
    optionsDiv.appendChild(btn);
  });
}


function teamLevel(onDone) {
  const container = document.getElementById('level-area');
  container.innerHTML = `
    <p class='level-instructions'>Click team members in the right order to unlock the door.</p>
    <div id="team-members" style="display:flex; justify-content:center; gap:24px; margin-top:20px;"></div>
    <div style="text-align:center; margin-top: 30px;">
      <img id="door-img" src="assets/team/door-locked.png" alt="Locked Door" style="width:100px; height:140px;"/>
    </div>
    <div id="feedback" style="margin-top:20px; font-weight:bold; min-height:24px; text-align:center;"></div>
  `;

  const teamDiv = document.getElementById('team-members');
  const feedback = document.getElementById('feedback');
  const doorImg = document.getElementById('door-img');

  const correctSequence = [2, 4, 1, 3]; // example: sequence of team member IDs
  let playerSequence = [];

  // Create team member buttons
  for (let i = 1; i <= 4; i++) {
    const member = document.createElement('img');
    member.src = `assets/team/team${i}.png`;
    member.style.width = '80px';
    member.style.height = '80px';
    member.style.borderRadius = '12px';
    member.style.cursor = 'pointer';
    member.style.border = '2px solid #ffe66d';
    member.dataset.id = i;
    member.onclick = () => {
      playerSequence.push(i);
      checkSequence();
    };
    teamDiv.appendChild(member);
  }

  function checkSequence() {
    const idx = playerSequence.length - 1;

    if (playerSequence[idx] !== correctSequence[idx]) {
      feedback.style.color = '#f44';
      feedback.textContent = 'Wrong order! Try again.';
      playerSequence = [];
      return;
    }

    if (playerSequence.length === correctSequence.length) {
      feedback.style.color = '#4cff3d';
      feedback.textContent = 'Team unlocked the door!';
      doorImg.src = 'assets/team/door-unlocked.png';
      setTimeout(onDone, 1400);
    } else {
      feedback.textContent = `Good! Keep going... (${playerSequence.length}/${correctSequence.length})`;
    }
  }
}






function mazeLevel(onDone) {
  const container = document.getElementById('level-area');
  container.innerHTML = `
    <p class="level-instructions" style="text-align:center; font-size:1.1rem; margin-bottom:12px;">
      Navigate the maze using arrow keys or on-screen buttons.<br>
      Reach the exit to unlock the full resume!
    </p>
    <div id="maze-game" style="
      margin: 0 auto; 
      position: relative; 
      width: 544px; 
      height: 544px; 
      border: 4px solid #ffe66d; 
      background:#222; 
      display: grid; 
      grid-template-columns: repeat(16, 32px); 
      grid-template-rows: repeat(16, 32px); 
      gap: 2px;
      user-select:none;
    "></div>

    <div style="margin-top:14px; text-align:center;">
      <button id="btn-up" style="margin-bottom:8px;">⬆️</button><br/>
      <button id="btn-left" style="margin-right:8px;">⬅️</button>
      <button id="btn-down" style="margin-right:8px;">⬇️</button>
      <button id="btn-right">➡️</button>
    </div>
    <div id="feedback" style="text-align:center; margin-top:20px; font-weight:bold; height:24px; color:#4cff3d;"></div>
    <div id="resume-final" style="
      display:none; 
      padding:20px; 
      color:#eee; 
      background:#111; 
      margin-top:24px; 
      max-width:600px; 
      margin-left:auto; 
      margin-right:auto; 
      border-radius:12px; 
      font-family: monospace;
    ">
      <h2 style="text-align:center; margin-bottom:12px;">VIDHI - Resume</h2>
      <div><strong>Location:</strong> New Delhi, India</div>
      <div><strong>Email:</strong> vidhic009@gmail.com</div>
      <div><strong>Phone:</strong> 8383843593</div>
      <hr/>
      <h3>Education</h3>
      <p>Bachelor of Science (B.Sc.) in Electronics (Honours)<br>Rajdhani College, University of Delhi - 2024</p>
      <p>ICSE Schooling, ST. FRANCIS SCHOOL, Shamli, Uttar Pradesh - 2021</p>
      <h3>Professional Experience</h3>
      <p>Choreographer, Delhi University, Delhi Dance Circuit<br>Designed & led choreography for university cultural events.</p>
      <p>UPSC Aspirant<br>Developed strong analytical, communication & leadership skills.</p>
      <h3>Skills</h3>
      <ul>
        <li>Choreography & Dance Performance</li>
        <li>Video Editing & Motion Graphics</li>
        <li>Creative Direction</li>
        <li>Research & Analytical Thinking</li>
        <li>Team Collaboration</li>
      </ul>
      <h3>Hobbies & Interests</h3>
      <p>Dance and Choreography, Video Editing, Content Creation, Stage production</p>
      <hr/>
      <p style="text-align:center; font-style: italic;">Thank you for exploring my gamified resume! Stay tuned for more levels coming soon.</p>
    </div>
  `;

  // Large complex maze 16x16 (1 = wall, 0 = path)
  const mazeData = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,0,1,0,0,0,0,1],
    [1,0,1,0,1,0,1,1,1,0,1,1,1,1,0,1],
    [1,0,1,0,0,0,1,0,1,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1],
    [1,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,1,0,1,0,1,0,1],
    [1,0,1,1,1,0,1,0,1,1,0,1,0,1,0,1],
    [1,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
    [1,0,1,0,1,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,0,1,1,1,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,1,0,0,0,0,0,0,1,0,1],
    [1,0,0,0,1,1,1,0,1,1,1,1,0,1,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
  ];

  const mazeElement = document.getElementById('maze-game');
  const feedback = document.getElementById('feedback');
  const resumeFinal = document.getElementById('resume-final');

  // Start position near top-left corridor
  let playerPos = {x:1, y:1};
  // Exit near bottom-right corridor
  const exitPos = {x:14, y:15};

  function renderMaze() {
    mazeElement.innerHTML = "";
    for(let y=0; y<mazeData.length; y++) {
      for(let x=0; x<mazeData[0].length; x++) {
        const cell = document.createElement('div');
        cell.style.width = "32px";
        cell.style.height = "32px";
        cell.style.boxSizing = "border-box";
        cell.style.borderRadius = "4px";

        if(mazeData[y][x] === 1){
          cell.style.backgroundColor = "#333"; // wall cell
        } else {
          cell.style.backgroundColor = "#111"; // path
        }

        if(x === playerPos.x && y === playerPos.y){
          cell.style.backgroundColor = "#00aaff";
          cell.style.backgroundImage = "url('assets/maze/player.png')";
          cell.style.backgroundSize = "contain";
          cell.style.backgroundRepeat = "no-repeat";
          cell.style.backgroundPosition = "center center";
        } else if (x === exitPos.x && y === exitPos.y) {
          cell.style.backgroundColor = "#00aa00";
          cell.style.backgroundImage = "url('assets/maze/exit.png')";
          cell.style.backgroundSize = "contain";
          cell.style.backgroundRepeat = "no-repeat";
          cell.style.backgroundPosition = "center center";
        }

        mazeElement.appendChild(cell);
      }
    }
  }

  function tryMove(dx, dy) {
    const newX = playerPos.x + dx;
    const newY = playerPos.y + dy;

    if(newX < 0 || newX >= 16 || newY < 0 || newY >= 16) return;
    if(mazeData[newY][newX] === 1) return; // wall blocks movement

    playerPos.x = newX;
    playerPos.y = newY;

    renderMaze();

   if (playerPos.x === exitPos.x && playerPos.y === exitPos.y) {
  feedback.textContent = "🏁 Maze complete! Loading full resume...";
  setTimeout(() => {
    mazeElement.style.display = "none";
    document.getElementById('btn-up').style.display = 'none';
    document.getElementById('btn-down').style.display = 'none';
    document.getElementById('btn-left').style.display = 'none';
    document.getElementById('btn-right').style.display = 'none';
    feedback.style.display = 'none';
    resumeFinal.style.display = 'block';

    // 👇 Add this message
    const clickMsg = document.createElement('div');
    clickMsg.textContent = "Click anywhere to finish.";
    clickMsg.style.textAlign = "center";
    clickMsg.style.marginTop = "20px";
    clickMsg.style.color = "#ffe66d";
    resumeFinal.appendChild(clickMsg);

    // 👇 Wait for a click to finish the level
    const finishHandler = () => {
      document.removeEventListener('click', finishHandler);
      onDone();
    };
    document.addEventListener('click', finishHandler);
  }, 2000);
}
}

  window.onkeydown = e => {
    switch(e.key){
      case 'ArrowUp': tryMove(0,-1); break;
      case 'ArrowDown': tryMove(0,1); break;
      case 'ArrowLeft': tryMove(-1,0); break;
      case 'ArrowRight': tryMove(1,0); break;
    }
  };

  document.getElementById('btn-up').onclick = () => tryMove(0,-1);
  document.getElementById('btn-down').onclick = () => tryMove(0,1);
  document.getElementById('btn-left').onclick = () => tryMove(-1,0);
  document.getElementById('btn-right').onclick = () => tryMove(1,0);

  renderMaze();
}


function levelComplete(achievement) {
  document.getElementById('screen').innerHTML += `<div class="achievement">Achievement Unlocked:<br>${achievement}</div>`;
  setTimeout(() => {
    if (currentLevel + 1 < levels.length) {
      document.getElementById('screen').innerHTML += `<button onclick="startLevel(${currentLevel + 1})">Next Level</button>`;
    } else {
      showEndScreen();
    }
  }, 1200);
}

function showEndScreen() {
  document.getElementById('screen').innerHTML = `<h2>All achievements completed!</h2>
  <p>Wait for more levels...</p>
  <div class="achievement">Thank you for playing!</div>`;
}

// Call start screen on load
showStartScreen();