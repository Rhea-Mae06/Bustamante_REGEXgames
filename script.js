// ---- Regex challenge pool ----
  const CHALLENGES = [
    { label: "STRONG PASSWORD", regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{10,}$/, hint: "10+ chars with lowercase, UPPERCASE, a digit, AND a symbol (!@#$%^&*) all present" },
    { label: "EMAIL (STRICT)",  regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, hint: "letters/numbers/./_/%/+/- before @, then a domain (subdomains ok), then a dot + letters" },
    { label: "IPv4 (VALID RANGE)", regex: /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/, hint: "4 numbers separated by dots, and each number must be a real, valid 0-255 value" },
    { label: "24-HR TIME",      regex: /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/, hint: "HH:MM:SS in 24-hour format — hours 00-23, minutes/seconds each 00-59" },
    { label: "SEMANTIC VERSION", regex: /^\d+\.\d+\.\d+(-[a-zA-Z0-9.]+)?$/, hint: "three numbers separated by dots (major.minor.patch), optionally a dash + tag after" },
    { label: "MAC ADDRESS",     regex: /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/, hint: "6 pairs of hex digits (0-9, A-F), each pair separated by a colon" },
    { label: "CREDIT CARD",     regex: /^(\d{4}-){3}\d{4}$/, hint: "4 groups of exactly 4 digits, separated by dashes" },
    { label: "FILE PATH",       regex: /^\/([\w-]+\/)*[\w-]+\.[a-z]{2,4}$/, hint: "Unix-style path starting with /, folders separated by /, ending in a filename with an extension" },
    { label: "REPEATED WORD",   regex: /^(\w+) \1$/, hint: "any word typed twice in a row, separated by exactly one space" },
    { label: "HTML TAG PAIR",   regex: /^<([a-z]+)>.*<\/\1>$/i, hint: "an opening tag, any content in between, then a closing tag with the same tag name" },
    { label: "ZIP CODE",        regex: /^\d{5}(-\d{4})?$/, hint: "5 digits, and optionally a dash followed by 4 more digits" },
    { label: "USD CURRENCY",    regex: /^\$\d{1,3}(,\d{3})*(\.\d{2})?$/, hint: "starts with $, digits that may use commas as thousands separators, optional 2-decimal cents" },
    { label: "BINARY NUMBER",   regex: /^[01]+$/, hint: "one or more digits, but only the digits 0 and 1 are allowed" },
    { label: "HEX COLOR CODE",  regex: /^#[0-9A-Fa-f]{6}$/, hint: "a # followed by exactly 6 hexadecimal digits (0-9, A-F)" },
    { label: "SCIENTIFIC NOTATION", regex: /^-?\d+(\.\d+)?[eE][+-]?\d+$/, hint: "a number (decimal optional), then e or E, then an optional sign and exponent digits" },
    { label: "TWITTER HANDLE",  regex: /^@[A-Za-z0-9_]{1,15}$/, hint: "an @ followed by 1-15 letters, numbers, or underscores" },
    { label: "URL SLUG",        regex: /^[a-z0-9]+(-[a-z0-9]+)*$/, hint: "lowercase words joined by single dashes, no spaces or capitals" },
    { label: "camelCase VAR",   regex: /^[a-z]+([A-Z][a-z0-9]*)*$/, hint: "starts lowercase, and every new word after that starts with a capital letter" },
    { label: "snake_case VAR",  regex: /^[a-z]+(_[a-z0-9]+)*$/, hint: "lowercase words joined together using underscores" },
    { label: "REPEATING DIGIT", regex: /^(\d)\1{3,}$/, hint: "the exact same digit repeated 4 or more times in a row" },
    { label: "GPS COORDINATE",  regex: /^-?\d{1,3}\.\d+,-?\d{1,3}\.\d+$/, hint: "two decimal numbers (minus sign optional on each) separated by a comma" },
    { label: "MARKDOWN BOLD",   regex: /^\*\*[^*]+\*\*$/, hint: "some text wrapped on both sides by two asterisks" },
    { label: "MARKDOWN LINK",   regex: /^\[[^\]]+\]\([^)]+\)$/, hint: "text in square brackets immediately followed by a URL in parentheses" },
    { label: "JSON KEY-VALUE",  regex: /^"[a-zA-Z0-9_]+":\s*"[^"]*"$/, hint: 'a quoted key, a colon, then a quoted value — like a single line from a JSON object' },
    { label: "CSS CLASS SELECTOR", regex: /^\.[a-zA-Z_-][a-zA-Z0-9_-]*$/, hint: "a dot immediately followed by a valid CSS class name" },
    { label: "UUID",            regex: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, hint: "hex digit groups of sizes 8-4-4-4-12, each group separated by a dash" },
    { label: "VOWEL-START WORD", regex: /^[aeiouAEIOU][a-zA-Z]*$/, hint: "any word where the very first letter is a vowel (a, e, i, o, or u)" },
    { label: "DOMAIN NAME",     regex: /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, hint: "lowercase labels separated by dots — a domain only, no path after it" },
    { label: "SINGLE-LINE COMMENT", regex: /^\/\/.*$/, hint: "must start with two forward slashes, then anything can follow" },
    { label: "VARIABLE ASSIGNMENT", regex: /^[a-zA-Z_]\w*\s*=\s*\d+;$/, hint: "a variable name, an equals sign, a number, then a semicolon at the end" },
    { label: "ISBN-13",         regex: /^97[89]-\d{1,5}-\d{1,7}-\d{1,7}-\d$/, hint: "starts with 978 or 979, followed by 4 dash-separated digit groups, last group is 1 digit" },
    { label: "FRACTION",        regex: /^\d+\/\d+$/, hint: "a number, a forward slash, then another number — like a fraction" },
    { label: "TEMPERATURE",     regex: /^-?\d+(\.\d+)?°[CF]$/, hint: "a number (decimal and minus sign both optional) followed by a degree symbol and C or F" },
    { label: "HASHTAG",         regex: /^#[A-Za-z][A-Za-z0-9]*$/, hint: "a # followed by a letter, then any mix of letters and numbers" },
    { label: "INTL PHONE NUMBER", regex: /^\+\d{1,3}\s?\d{7,12}$/, hint: "a + sign, 1-3 digit country code, optional space, then 7-12 more digits" },
    { label: "DATE (MM/DD/YYYY)", regex: /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/, hint: "MM/DD/YYYY where the month and day must be real valid values" },
    { label: "PLURAL WORD",     regex: /^[a-zA-Z]+s$/, hint: "any word made only of letters, as long as it ends in the letter s" },
    { label: "QUERY STRING PARAM", regex: /^[a-zA-Z_]+=[a-zA-Z0-9_]+$/, hint: "a key made of letters/underscores, an equals sign, then a value" },
    { label: "CURRENCY CODE + AMOUNT", regex: /^[A-Z]{3}\s\d+(\.\d{2})?$/, hint: "3 uppercase letters, a space, then a number (optional 2-decimal amount)" },
    { label: "LICENSE PLATE",   regex: /^[A-Z]{3}-\d{4}$/, hint: "3 uppercase letters, a dash, then exactly 4 digits" }
  ];

  const ROUNDS = 10;
  const ROUND_SECONDS = 20; // time bar drains fully over this window
  const MAX_POINTS = 10;
  const MIN_POINTS = 1; // correct answers never score 0

  // ---- Sound engine (synthesized, no external audio files needed) ----
  let audioCtx = null;
  let masterGain = null;
  let sfxGain = null;
  let musicGain = null;
  let musicTimer = null;
  let musicStep = 0;
  let isMuted = false;
  const MUSIC_NOTES = [220, 261.63, 329.63, 261.63, 220, 174.61, 220, 261.63];

  function initAudio(){
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = isMuted ? 0 : 1;
    masterGain.connect(audioCtx.destination);

    sfxGain = audioCtx.createGain();
    sfxGain.gain.value = 0.25;
    sfxGain.connect(masterGain);

    musicGain = audioCtx.createGain();
    musicGain.gain.value = 0.05;
    musicGain.connect(masterGain);
  }

  function playTone(freq, duration, type, gainNode, startDelay){
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = type || 'square';
    osc.frequency.value = freq;
    osc.connect(env);
    env.connect(gainNode || sfxGain);
    const now = audioCtx.currentTime + (startDelay || 0);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(1, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick(){ playTone(440, 0.06, 'square'); }
  function playCorrect(){
    playTone(523.25, 0.1, 'square');
    playTone(659.25, 0.1, 'square', sfxGain, 0.09);
    playTone(783.99, 0.15, 'square', sfxGain, 0.18);
  }
  function playWrong(){
    playTone(180, 0.18, 'sawtooth');
    playTone(140, 0.22, 'sawtooth', sfxGain, 0.12);
  }
  function playTimeout(){
    playTone(220, 0.25, 'triangle');
    playTone(110, 0.3, 'triangle', sfxGain, 0.15);
  }
  function playGameOver(){
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.18, 'square', sfxGain, i * 0.15));
  }

  function startMusic(){
    if (!audioCtx || musicTimer) return;
    musicStep = 0;
    const stepTime = 0.28;
    function scheduleStep(){
      const freq = MUSIC_NOTES[musicStep % MUSIC_NOTES.length];
      playTone(freq, stepTime * 0.85, 'triangle', musicGain);
      musicStep++;
    }
    scheduleStep();
    musicTimer = setInterval(scheduleStep, stepTime * 1000);
  }

  function stopMusic(){
    clearInterval(musicTimer);
    musicTimer = null;
  }

  function toggleMute(){
    initAudio();
    isMuted = !isMuted;
    if (masterGain) masterGain.gain.value = isMuted ? 0 : 1;
    document.getElementById('btn-mute').textContent = isMuted ? '🔇' : '🔊';
  }

  let queue = [];
  let roundIndex = 0;
  let score = 0;
  let startTime = 0;
  let timerInterval = null;
  let lastTickSecond = -1;

  const screens = {
    start: document.getElementById('screen-start'),
    game: document.getElementById('screen-game'),
    end: document.getElementById('screen-end')
  };

  function showScreen(name){
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
  }

  function shuffle(arr){
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startGame(){
    queue = shuffle(CHALLENGES).slice(0, ROUNDS);
    roundIndex = 0;
    score = 0;
    updateScoreHud();
    showScreen('game');
    loadRound();
  }

  function loadRound(){
    const challenge = queue[roundIndex];
    document.getElementById('hud-round').textContent = `ROUND ${roundIndex + 1}/${ROUNDS}`;
    document.getElementById('level-tag').textContent =
      `LEVEL ${String(roundIndex + 1).padStart(2, '0')} — ${challenge.label}`;
    document.getElementById('pattern-text').textContent = challenge.regex.source
      ? `/${challenge.regex.source}/${challenge.regex.flags}`
      : challenge.regex.toString();
    const input = document.getElementById('answer-input');
    input.value = '';
    input.disabled = false;
    document.getElementById('btn-submit').disabled = false;
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';
    const hintBox = document.getElementById('hint-text');
    hintBox.textContent = challenge.hint || '';
    hintBox.classList.remove('show');
    input.focus();

    startTime = Date.now();
    lastTickSecond = -1;
    updateTimerBar();
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimerBar, 200);
  }

  function updateTimerBar(){
    const elapsed = (Date.now() - startTime) / 1000;
    const pct = Math.max(0, 100 - (elapsed / ROUND_SECONDS) * 100);
    const fill = document.getElementById('timer-fill');
    fill.style.width = pct + '%';
    const isWarn = pct < 35;
    fill.classList.toggle('warn', isWarn);

    const wholeSecond = Math.floor(elapsed);
    if (wholeSecond !== lastTickSecond && wholeSecond > 0 && elapsed < ROUND_SECONDS){
      lastTickSecond = wholeSecond;
      playTone(isWarn ? 880 : 660, 0.05, 'square', sfxGain);
    }

    if (elapsed >= ROUND_SECONDS){
      handleTimeout();
    }
  }

  function handleTimeout(){
    clearInterval(timerInterval);
    playTimeout();
    const feedback = document.getElementById('feedback');
    feedback.textContent = "⏱ TIME'S UP!";
    feedback.className = 'feedback incorrect';
    document.getElementById('answer-input').disabled = true;
    document.getElementById('btn-submit').disabled = true;
    setTimeout(nextRound, 900);
  }

  function elapsedSeconds(){
    return (Date.now() - startTime) / 1000;
  }

  function updateScoreHud(){
    document.getElementById('hud-score').textContent = score;
  }

  // FIX: previously this was `Math.max(10 - elapsedSeconds(), 0)`.
  // Since elapsedSeconds() ticks in whole seconds and ROUND_SECONDS was 20,
  // any answer taking 10+ seconds always scored exactly 0 even when correct.
  // Now the decay is scaled to the full ROUND_SECONDS window, and correct
  // answers are guaranteed at least MIN_POINTS so score never reads 0.
  function calculateEarnedPoints(){
    const elapsed = elapsedSeconds();
    const ratio = Math.min(elapsed / ROUND_SECONDS, 1); // 0 -> 1 over the round
    const raw = MAX_POINTS - Math.round(ratio * (MAX_POINTS - MIN_POINTS));
    return Math.max(raw, MIN_POINTS);
  }

  function submitAnswer(){
    const challenge = queue[roundIndex];
    const value = document.getElementById('answer-input').value;
    const feedback = document.getElementById('feedback');

    if (challenge.regex.test(value) && value.length > 0){
      const earned = calculateEarnedPoints();
      score += earned;
      updateScoreHud();
      playCorrect();
      feedback.textContent = `✔ CORRECT! +${earned} pts`;
      feedback.className = 'feedback correct';
      clearInterval(timerInterval);
      document.getElementById('answer-input').disabled = true;
      document.getElementById('btn-submit').disabled = true;
      setTimeout(nextRound, 900);
    } else {
      playWrong();
      feedback.textContent = '✘ INCORRECT — try again or skip';
      feedback.className = 'feedback incorrect';
    }
  }

  function skipRound(){
    clearInterval(timerInterval);
    playClick();
    nextRound();
  }

  function nextRound(){
    roundIndex++;
    if (roundIndex >= ROUNDS){
      endGame();
    } else {
      loadRound();
    }
  }

  function endGame(){
    clearInterval(timerInterval);
    stopMusic();
    playGameOver();
    showScreen('end');
    document.getElementById('final-score').textContent = score;
  }

  document.getElementById('btn-start').addEventListener('click', () => {
    initAudio();
    playClick();
    startMusic();
    startGame();
  });
  document.getElementById('btn-submit').addEventListener('click', submitAnswer);
  document.getElementById('btn-skip').addEventListener('click', skipRound);
  document.getElementById('btn-hint').addEventListener('click', () => {
    playClick();
    document.getElementById('hint-text').classList.toggle('show');
  });
  document.getElementById('btn-restart').addEventListener('click', () => {
    playClick();
    startMusic();
    startGame();
  });
  document.getElementById('btn-mute').addEventListener('click', toggleMute);
  document.getElementById('answer-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitAnswer();
  });
