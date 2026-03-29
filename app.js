// app.js - Logic for Rishi Odyssey

// --- CONFIGURATION ---
const SYSTEM_CONFIG = {
  xpPerMission: 25,     // Amount of XP awarded per mission type per day
  totalDays: 60,        // Tracking period
  levelDivisor: 200,    // Level = Math.floor(XP / 200)
  missions: [
    { type: 'architect', name: 'Architect', color: 'badge-architect' },
    { type: 'maker', name: 'Maker', color: 'badge-maker' },
    { type: 'ai', name: 'AI', color: 'badge-ai' },
    { type: 'physical', name: 'Physical', color: 'badge-physical' }
  ],
  avatars: [
    { minLevel: 1, icon: '🧑‍🚀', name: 'Beginner' },
    { minLevel: 2, icon: '🤖', name: 'Intermediate' }, // At 200+ XP
    { minLevel: 4, icon: '🦸', name: 'Advanced' }     // At 600+ XP (Level 4 technically since it starts at 1? Actually: level 0=Beginner? Formula: Level = Floor(XP/200) + 1)
  ],
  mapNodes: [
    { id: 'node-start', reqXp: 0, label: '🌱 Start', tooltip: 'The journey begins' },
    { id: 'node-build', reqXp: 50, label: '⚙️ Build', tooltip: 'First steps in creation' },
    { id: 'node-ai', reqXp: 200, label: '🤖 AI', tooltip: 'Unlocking Intelligence' },
    { id: 'node-creator', reqXp: 400, label: '🎬 Creator', tooltip: 'Mastering Content' },
    { id: 'node-boss', reqXp: 700, label: '🏆 Boss', tooltip: 'Final Trial' },
  ],
  badges: [
    { id: 'badge-starter', reqXp: 100, icon: '🌟', tooltip: 'Starter - 100 XP' },
    { id: 'badge-builder', reqXp: 300, icon: '🧱', tooltip: 'Builder - 300 XP' },
    { id: 'badge-master', reqXp: 600, icon: '👑', tooltip: 'Master - 600 XP' },
    { id: 'badge-innovator', reqXp: 900, icon: '💡', tooltip: 'Innovator - 900 XP' },
    { id: 'badge-visionary', reqXp: 1200, icon: '👁️', tooltip: 'Visionary - 1200 XP' },
    { id: 'badge-champion', reqXp: 1500, icon: '🏆', tooltip: 'Champion - 1500 XP' },
    { id: 'badge-legend', reqXp: 2000, icon: '🐉', tooltip: 'Legend - 2000 XP' },
    { id: 'badge-mythic', reqXp: 2500, icon: '✨', tooltip: 'Mythic - 2500 XP' }
  ],
  missionData: [ // Expanded missions
    // --- ARCHITECT MISSIONS ---
    {
      category: 'Architect', badgeClass: 'badge-architect', icon: '🤖',
      title: 'Roblox Obby Builder',
      steps: ['Open Roblox Studio', 'Build a 5-stage Obby', 'Add basic Lua spawn scripting', 'Publish map privately'],
      output: 'A playable Roblox Obby link'
    },
    {
      category: 'Architect', badgeClass: 'badge-architect', icon: '🏠',
      title: 'Minecraft Redstone Logic',
      steps: ['Open Minecraft', 'Build a 2x2 piston door', 'Connect redstone logically'],
      output: 'A working Redstone contraption'
    },
    {
      category: 'Architect', badgeClass: 'badge-architect', icon: '🐍',
      title: 'Python Text Adventure',
      steps: ['Learn basic Python print/input statements', 'Design a 3-room text game map', 'Write the conditional logic', 'Playtest the game'],
      output: 'A playable Python command-line game'
    },
    {
      category: 'Architect', badgeClass: 'badge-architect', icon: '🐱',
      title: 'Scratch Platformer',
      steps: ['Open Scratch', 'Add gravity block physics', 'Make a character jump across platforms', 'Implement a scoring system'],
      output: 'Completed Scratch game'
    },
    {
      category: 'Architect', badgeClass: 'badge-architect', icon: '🏙️',
      title: 'LEGO City Planner',
      steps: ['Plan a city grid on paper', 'Build 3 distinct zones (residential, commercial, industrial)', 'Add roads and infrastructure'],
      output: 'Top-down photo of the LEGO city'
    },
    {
      category: 'Architect', badgeClass: 'badge-architect', icon: '🌐',
      title: 'HTML/CSS PortFolio',
      steps: ['Setup code editor (VSCode)', 'Write basic HTML boilerplate', 'Style with colors and flexbox using CSS', 'Add your Avatar and name'],
      output: 'A responsive personal bio webpage'
    },

    // --- MAKER MISSIONS ---
    {
      category: 'Maker', badgeClass: 'badge-maker', icon: '🛠️',
      title: '3D Pen Sculpture',
      steps: ['Select a blueprint/idea', 'Build physical object using 3D pen', 'Record cinematic reveal video (10s)'],
      output: 'Physical 3D object & short cinematic'
    },
    {
      category: 'Maker', badgeClass: 'badge-maker', icon: '⚡',
      title: 'Robotics Assembly',
      steps: ['Take a DIY robotics kit', 'Assemble motor and chassis', 'Test battery connection'],
      output: 'Moving physical vehicle'
    },
    {
      category: 'Maker', badgeClass: 'badge-maker', icon: '📦',
      title: 'Cardboard Arcade Game',
      steps: ['Design mechanics on paper', 'Cut cardboard slots safely', 'Test playability with a marble or ball', 'Decorate exterior'],
      output: 'Functioning cardboard arcade machine'
    },
    {
      category: 'Maker', badgeClass: 'badge-maker', icon: '🔌',
      title: 'Basic Soldering/Electronics',
      steps: ['Review safety rules & wear glasses', 'Solder or breadboard an LED to a battery', 'Add a switch mechanism', 'Test continuity'],
      output: 'A working electronic light circuit'
    },
    {
      category: 'Maker', badgeClass: 'badge-maker', icon: '🎬',
      title: 'Stop-Motion Animation',
      steps: ['Set up a static phone tripod', 'Take 50+ photos of moving objects (LEGO/Clay)', 'Compile frames in CapCut', 'Add sound effects'],
      output: 'A 5-second stop-motion short film'
    },
    {
      category: 'Maker', badgeClass: 'badge-maker', icon: '🪵',
      title: 'DIY Birdhouse',
      steps: ['Measure and mark cardboard/wood panels', 'Cut pieces safely', 'Assemble with glue or nails', 'Paint and waterproof'],
      output: 'A completed outdoor birdhouse'
    },

    // --- AI MISSIONS ---
    {
      category: 'AI', badgeClass: 'badge-ai', icon: '🧠',
      title: 'Face Recognition System',
      steps: ['Open PictoBlox / Quarky', 'Train AI with 3 faces', 'Write block code to trigger alert for unknown faces'],
      output: 'Working face detection camera script'
    },
    {
      category: 'AI', badgeClass: 'badge-ai', icon: '💬',
      title: 'Chatbot Creation',
      steps: ['Use an AI block-coding platform', 'Create a bot that answers 5 specific questions', 'Test the conversation'],
      output: 'Interactive Chatbot'
    },
    {
      category: 'AI', badgeClass: 'badge-ai', icon: '🎨',
      title: 'AI Image Prompt Engineering',
      steps: ['Open an AI Image Generator', 'Write 5 complex prompts using style modifiers', 'Select the best output', 'Upscale and save'],
      output: 'A gallery of 3 high-quality AI generated art pieces'
    },
    {
      category: 'AI', badgeClass: 'badge-ai', icon: '🎙️',
      title: 'Voice Assistant Script',
      steps: ['Use Python or Scratch voice plugins', 'Program it to recognize 3 specific voice commands', 'Map commands to visual actions or sounds', 'Test live'],
      output: 'Voice controlled application'
    },
    {
      category: 'AI', badgeClass: 'badge-ai', icon: '🖐️',
      title: 'Teachable Machine Model',
      steps: ['Open Google Teachable Machine', 'Train vision model on Rock/Paper/Scissors signs', 'Export the model', 'Test it via webcam'],
      output: 'A trained AI classification model'
    },
    {
      category: 'AI', badgeClass: 'badge-ai', icon: '📖',
      title: 'AI Story Co-Author',
      steps: ['Give an LLM a prompt for a sci-fi story', 'Steer the plot over 5 back-and-forth turns', 'Edit the AI output into a coherent narrative', 'Read aloud'],
      output: 'A one-page collaborative short story'
    },

    // --- PHYSICAL MISSIONS ---
    {
      category: 'Physical', badgeClass: 'badge-physical', icon: '⚽',
      title: 'Outdoor Active',
      steps: ['Go outside to park/field', 'Play football, horse riding, or go-karting', 'Must include social interaction with peers or family'],
      output: '60 minutes of elevated heart rate'
    },
    {
      category: 'Physical', badgeClass: 'badge-physical', icon: '🏃',
      title: 'Agility Course',
      steps: ['Set up 5 obstacles in garden', 'Time yourself completing the course 3 times', 'Try to beat your best time'],
      output: 'Completed physical challenge'
    },
    {
      category: 'Physical', badgeClass: 'badge-physical', icon: '🚴',
      title: 'Cycling Challenge',
      steps: ['Check bicycle tire pressure and helmet', 'Map out a 5km safe route', 'Cycle the route', 'Track time on Strava or stopwatch'],
      output: 'Completed 5km cycle ride'
    },
    {
      category: 'Physical', badgeClass: 'badge-physical', icon: '➰',
      title: 'Jump Rope Mastery',
      steps: ['Practice basic jump for 5 mins', 'Attempt double-unders or cross-overs', 'Record a continuous 1-minute session without tripping'],
      output: 'Video of unbroken 1-minute jump rope'
    },
    {
      category: 'Physical', badgeClass: 'badge-physical', icon: '💪',
      title: 'Bodyweight Workout',
      steps: ['Do 3 sets of 10 pushups', 'Do 3 sets of 15 air squats', 'Hold a 30-second plank x3', 'Hydrate and stretch'],
      output: 'Completed workout log entry'
    },
    {
      category: 'Physical', badgeClass: 'badge-physical', icon: '🏊',
      title: 'Swimming / Water Sport',
      steps: ['Visit local pool or beach', 'Swim for 30 minutes continuously', 'Practice a new stroke or treading water', 'Cool down'],
      output: '30 minutes of aquatic exercise'
    }
  ]
};

// --- STATE ---
const STATE = {
  xp: 0,
  completedMissions: {}, // {'day-index': ['architect', 'maker']}
  logs: []
};

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderCalendar();
  renderMissions();
  renderMap();
  renderBadges();
  updateUI();
  setupAudio();
  
  document.getElementById('clear-log-btn').addEventListener('click', () => {
    STATE.logs = [];
    saveState();
    updateUI();
  });
});

// --- AUDIO ---
let bgMusic;
function setupAudio() {
  bgMusic = document.getElementById('bg-music');
  bgMusic.volume = 0.3;
}
function playBgMusic() {
  if (bgMusic && bgMusic.paused) {
    // Only try to play if user interaction has occurred
    bgMusic.play().catch(e => console.log("Audio play prevented until further interaction", e));
  }
}

// --- STATE MANAGEMENT ---
function loadState() {
  const saved = localStorage.getItem('rishiOdysseySaveV1');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      STATE.xp = parsed.xp || 0;
      STATE.completedMissions = parsed.completedMissions || {};
      STATE.logs = parsed.logs || [];
      addLog('System state loaded successfully.', 'system', false);
    } catch(e) {
      console.error("Save file corrupted");
      addLog('Save file corrupted. Starting fresh.', 'warning', true);
    }
  } else {
    addLog('Rishi Odyssey System Initialized.', 'system', true);
  }
}

function saveState() {
  localStorage.setItem('rishiOdysseySaveV1', JSON.stringify(STATE));
}

// --- LOGGING ---
function addLog(message, type = 'default', save = true) {
  const time = new Date().toLocaleTimeString([], { hour12: false });
  const logEntry = { time, message, type };
  STATE.logs.unshift(logEntry); // Add to top
  
  // Keep only last 50 logs to prevent infinite growth
  if (STATE.logs.length > 50) STATE.logs.pop(); 
  
  if (save) saveState();
  renderLogs(); // Optional: Re-rendering entirely or appending.
}

function renderLogs() {
  const logsContainer = document.getElementById('log-entries');
  logsContainer.innerHTML = '';
  
  STATE.logs.forEach(log => {
    const el = document.createElement('div');
    el.className = `log-entry ${log.type === 'event-xp' ? 'event-xp' : log.type === 'event-level' ? 'event-level' : ''}`;
    el.innerHTML = `<span class="timestamp">[${log.time}]</span> <span class="log-text">${log.message}</span>`;
    logsContainer.appendChild(el);
  });
}

// --- RENDERING VIEWS ---
function renderMissions() {
  const container = document.getElementById('mission-carousel');
  container.innerHTML = '';
  
  SYSTEM_CONFIG.missionData.forEach(m => {
    const card = document.createElement('div');
    card.className = 'mission-card glass-panel';
    
    let stepsHtml = m.steps.map(s => `<li>${s}</li>`).join('');
    
    card.innerHTML = `
      <h3>
        <span>${m.icon} ${m.title}</span>
        <span class="mission-badge ${m.badgeClass}">${m.category}</span>
      </h3>
      <ol class="mission-steps">
        ${stepsHtml}
      </ol>
      <div class="mission-output">
        <strong>Goal:</strong> ${m.output}
      </div>
    `;
    container.appendChild(card);
  });
}

function renderMap() {
  const container = document.getElementById('map-path');
  container.innerHTML = '';
  
  SYSTEM_CONFIG.mapNodes.forEach((node, index) => {
    const el = document.createElement('div');
    el.className = 'map-node';
    el.id = node.id;
    el.innerHTML = `
      <div class="node-icon" title="${node.tooltip}">${node.label.split(' ')[0]}</div>
      <div class="node-label">${node.label.split(' ')[1]}</div>
      <div class="node-xp">${node.reqXp} XP</div>
    `;
    container.appendChild(el);
  });
}

function renderBadges() {
  const container = document.getElementById('badge-grid');
  container.innerHTML = '';
  
  SYSTEM_CONFIG.badges.forEach(badge => {
    const el = document.createElement('div');
    el.className = 'badge-item';
    el.id = badge.id;
    el.setAttribute('data-tooltip', badge.tooltip);
    el.innerText = badge.icon;
    container.appendChild(el);
  });
}

function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = '';
  
  for (let i = 0; i < SYSTEM_CONFIG.totalDays; i++) {
    const dayBox = document.createElement('div');
    dayBox.className = 'cal-day-box';
    
    const dayTitle = document.createElement('div');
    dayTitle.className = 'cal-day-title';
    dayTitle.innerText = `D${i+1}`;
    dayBox.appendChild(dayTitle);
    
    const togglesGrid = document.createElement('div');
    togglesGrid.className = 'cal-toggles';
    
    SYSTEM_CONFIG.missions.forEach(m => {
      const btn = document.createElement('button');
      btn.className = `toggle-btn type-${m.type}`;
      btn.title = `Toggle ${m.name} XP (Day ${i+1})`;
      
      // Preset active state
      if (STATE.completedMissions[i] && STATE.completedMissions[i].includes(m.type)) {
        btn.classList.add('active');
      }
      
      btn.addEventListener('click', () => handleToggle(i, m.type, btn));
      togglesGrid.appendChild(btn);
    });
    
    dayBox.appendChild(togglesGrid);
    grid.appendChild(dayBox);
  }
}

// --- INTERACTION LOGIC ---
function handleToggle(dayIndex, type, btnEl) {
  playBgMusic(); // Attempt to start music
  
  if (!STATE.completedMissions[dayIndex]) {
    STATE.completedMissions[dayIndex] = [];
  }
  
  const dayMissions = STATE.completedMissions[dayIndex];
  const isActive = dayMissions.includes(type);
  
  if (isActive) {
    // Untoggle
    STATE.completedMissions[dayIndex] = dayMissions.filter(t => t !== type);
    btnEl.classList.remove('active');
    
    if (STATE.completedMissions[dayIndex].length === 0) {
      delete STATE.completedMissions[dayIndex]; // clean up
    }
    addLog(`Reverted: ${type.toUpperCase()} mission on Day ${dayIndex+1}`, 'default', false);
  } else {
    // Toggle ON
    STATE.completedMissions[dayIndex].push(type);
    btnEl.classList.add('active');
    addLog(`Completed: ${type.toUpperCase()} mission on Day ${dayIndex+1}!`, 'event-xp', false);
  }
  
  recalculateXP(); // This handles XP, levels, and saving entirely
}

// --- CORE XP ENGINE ---
function recalculateXP() {
  const oldLevel = getLevelFromXP(STATE.xp);
  
  // Recalculate from pure state
  let totalXP = 0;
  for (const day in STATE.completedMissions) {
    totalXP += (STATE.completedMissions[day].length * SYSTEM_CONFIG.xpPerMission);
  }
  
  STATE.xp = totalXP;
  
  const newLevel = getLevelFromXP(STATE.xp);
  if (newLevel > oldLevel) {
    addLog(`LEVEL UP! Reached Level ${newLevel}!`, 'event-level', false);
  } else if (newLevel < oldLevel) {
    addLog(`Level dropped to ${newLevel}.`, 'warning', false);
  }
  
  saveState();
  updateUI();
}

function getLevelFromXP(xp) {
  // e.g. 0 XP = Level 1, 200 XP = Level 2, 400 XP = Level 3
  return Math.floor(xp / SYSTEM_CONFIG.levelDivisor) + 1;
}

// --- UI UPDATES ---
function updateUI() {
  const level = getLevelFromXP(STATE.xp);
  
  // 1. Update Topbar
  document.getElementById('xp-text').innerText = `${STATE.xp} XP`;
  
  // Calculate percentage to next level
  const nextLevelParams = level * SYSTEM_CONFIG.levelDivisor;
  const currentLevelBase = (level - 1) * SYSTEM_CONFIG.levelDivisor;
  const xpIntoLevel = STATE.xp - currentLevelBase;
  const requiredForNext = nextLevelParams - currentLevelBase;
  const fillPercentage = Math.min(100, Math.max(0, (xpIntoLevel / requiredForNext) * 100));
  
  document.getElementById('xp-fill').style.width = `${fillPercentage}%`;
  
  // Determine Avatar
  let currentAvatar = SYSTEM_CONFIG.avatars[0];
  for (let i = SYSTEM_CONFIG.avatars.length - 1; i >= 0; i--) {
    if (level >= SYSTEM_CONFIG.avatars[i].minLevel) {
      currentAvatar = SYSTEM_CONFIG.avatars[i];
      break;
    }
  }
  
  document.getElementById('avatar-icon').innerText = currentAvatar.icon;
  document.getElementById('level-display').innerText = `Level ${level}: ${currentAvatar.name}`;
  
  // 2. Update Map Nodes
  SYSTEM_CONFIG.mapNodes.forEach(node => {
    const el = document.getElementById(node.id);
    if (el) {
      if (STATE.xp >= node.reqXp) {
        el.classList.add('unlocked');
      } else {
        el.classList.remove('unlocked');
      }
    }
  });
  
  // 3. Update Badges
  SYSTEM_CONFIG.badges.forEach(badge => {
    const el = document.getElementById(badge.id);
    if (el) {
      if (STATE.xp >= badge.reqXp) {
        el.classList.add('unlocked');
      } else {
        el.classList.remove('unlocked');
      }
    }
  });

  // Re-render logs just in case they aren't fresh
  renderLogs();
}
