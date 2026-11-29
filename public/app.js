// Zəka Arenası - Frontend Client Engine
const socket = io();

// State
let currentUser = {
  id: null,
  username: '',
  roomId: '',
  isHost: false,
  isMuted: true
};

let currentRoom = null;
let renderedChatIds = new Set();
let localStream = null;
let peerConnections = {}; // peerId -> RTCPeerConnection
let audioContext = null;
let audioAnalyser = null;
let speakingInterval = null;

// Audio Configuration (Free public Google STUN servers)
const rtcConfig = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' }
  ]
};

// DOM Elements
const views = {
  lobby: document.getElementById('lobby-view'),
  arena: document.getElementById('arena-view')
};

const el = {
  createName: document.getElementById('create-username'),
  createDiscussTime: document.getElementById('create-discuss-time'),
  createCategory: document.getElementById('create-category'),
  btnCreateRoom: document.getElementById('btn-create-room'),

  joinName: document.getElementById('join-username'),
  joinRoomCode: document.getElementById('join-room-code'),
  btnJoinRoom: document.getElementById('btn-join-room'),

  badgeRoomCode: document.getElementById('badge-room-code'),
  roomCodeDisplay: document.getElementById('display-room-code'),
  btnCopyCode: document.getElementById('btn-copy-code'),

  // Game UI
  roundDisplay: document.getElementById('round-display'),
  phaseBadge: document.getElementById('phase-badge'),
  timerDisplay: document.getElementById('timer-display'),
  questionCategory: document.getElementById('question-category'),
  questionText: document.getElementById('question-text'),

  answerSection: document.getElementById('answer-section'),
  answerInput: document.getElementById('answer-input'),
  btnSubmitAnswer: document.getElementById('btn-submit-answer'),
  answerStatus: document.getElementById('answer-status'),

  revealBox: document.getElementById('reveal-box'),
  correctAnswerText: document.getElementById('correct-answer-text'),
  explanationText: document.getElementById('explanation-text'),
  teamAnswerDisplay: document.getElementById('team-answer-display'),

  // Host Controls
  hostControls: document.getElementById('host-controls'),
  btnStartGame: document.getElementById('btn-start-game'),
  btnSkipReading: document.getElementById('btn-skip-reading'),
  btnForceReveal: document.getElementById('btn-force-reveal'),
  btnNextQuestion: document.getElementById('btn-next-question'),

  // Voice
  btnMicToggle: document.getElementById('btn-mic-toggle'),
  micIcon: document.getElementById('mic-icon'),
  micText: document.getElementById('mic-text'),
  remoteAudios: document.getElementById('remote-audios'),

  // Sidebar
  userList: document.getElementById('user-list'),
  userCountBadge: document.getElementById('user-count-badge'),
  chatMessages: document.getElementById('chat-messages'),
  chatInput: document.getElementById('chat-input'),
  btnSendChat: document.getElementById('btn-send-chat'),

  // Bank stats
  statTotal: document.getElementById('stat-total'),
  statIdman: document.getElementById('stat-idman'),
  statFilm: document.getElementById('stat-film'),
  statMusiqi: document.getElementById('stat-musiqi'),
  statMifologiya: document.getElementById('stat-mifologiya'),

  // Question Modal
  btnOpenBank: document.getElementById('btn-open-bank'),
  btnCloseBank: document.getElementById('btn-close-bank'),
  bankModal: document.getElementById('bank-modal'),
  btnAddQuestion: document.getElementById('btn-add-question'),
  newQCategory: document.getElementById('new-q-category'),
  newQText: document.getElementById('new-q-text'),
  newQAnswer: document.getElementById('new-q-answer'),
  newQAcceptable: document.getElementById('new-q-acceptable'),
  newQExplanation: document.getElementById('new-q-explanation')
};

// Initialize Stats — həmişə serverdən real sayı götür
function fetchStats() {
  fetch('/api/stats?t=' + Date.now())   // cache-bypass
    .then(r => r.json())
    .then(data => {
      if (el.statTotal)      el.statTotal.textContent      = data.total;
      if (el.statIdman)      el.statIdman.textContent      = data.idman;
      if (el.statFilm)       el.statFilm.textContent       = data.film;
      if (el.statMusiqi)     el.statMusiqi.textContent     = data.musiqi;
      if (el.statMifologiya) el.statMifologiya.textContent = data.mifologiya;
    })
    .catch(() => {});
}
fetchStats();

// URL Query Param auto-fill room code (e.g. ?room=ZKA-1234)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has('room') && el.joinRoomCode) {
  el.joinRoomCode.value = urlParams.get('room');
}

// Switch Views
function showView(viewName) {
  Object.keys(views).forEach(k => {
    views[k].style.display = k === viewName ? 'grid' : 'none';
  });
}

// WebRTC Voice Setup
async function initVoice() {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    // Start muted by default
    localStream.getAudioTracks().forEach(track => { track.enabled = false; });
    currentUser.isMuted = true;
    updateMicButtonUI();

    // Audio level analyzer for speech indicator
    setupAudioAnalyser(localStream);

    // Announce voice presence
    socket.emit('voice-join');
  } catch (err) {
    console.warn('Mikrofona icazə verilmədi və ya mikrofon tapılmadı:', err);
    el.micText.textContent = 'Mikrofon xətası';
    el.btnMicToggle.disabled = true;
  }
}

function setupAudioAnalyser(stream) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioContext = new AudioCtx();
    const source = audioContext.createMediaStreamSource(stream);
    audioAnalyser = audioContext.createAnalyser();
    audioAnalyser.fftSize = 256;
    source.connect(audioAnalyser);

    const bufferLength = audioAnalyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    let wasSpeaking = false;

    speakingInterval = setInterval(() => {
      if (!localStream || currentUser.isMuted) {
        if (wasSpeaking) {
          wasSpeaking = false;
          socket.emit('voice-speaking-status', { isSpeaking: false });
        }
        return;
      }

      audioAnalyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < bufferLength; i++) {
        sum += dataArray[i];
      }
      let avg = sum / bufferLength;
      let isSpeaking = avg > 25; // threshold for human voice

      if (isSpeaking !== wasSpeaking) {
        wasSpeaking = isSpeaking;
        socket.emit('voice-speaking-status', { isSpeaking });
      }
    }, 200);
  } catch (e) {
    console.error('Audio Analyser xətası:', e);
  }
}

function updateMicButtonUI() {
  if (currentUser.isMuted) {
    el.btnMicToggle.className = 'btn-mic muted';
    el.micIcon.textContent = '🔇';
    el.micText.textContent = 'Səsi Aç';
  } else {
    el.btnMicToggle.className = 'btn-mic active';
    el.micIcon.textContent = '🎙️';
    el.micText.textContent = 'Səsi Bağla (Aktiv)';
  }
}

function toggleMicrophone() {
  if (!localStream) {
    initVoice();
    return;
  }
  const audioTracks = localStream.getAudioTracks();
  if (audioTracks.length > 0) {
    currentUser.isMuted = !currentUser.isMuted;
    audioTracks[0].enabled = !currentUser.isMuted;
    updateMicButtonUI();
    socket.emit('voice-mute-toggle', { isMuted: currentUser.isMuted });
  }
}

// WebRTC Peer Connection Helper
function createPeerConnection(peerId) {
  const pc = new RTCPeerConnection(rtcConfig);
  peerConnections[peerId] = pc;

  if (localStream) {
    localStream.getTracks().forEach(track => {
      pc.addTrack(track, localStream);
    });
  }

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      socket.emit('voice-ice-candidate', {
        targetPeerId: peerId,
        candidate: event.candidate
      });
    }
  };

  pc.ontrack = (event) => {
    let audioEl = document.getElementById(`audio-${peerId}`);
    if (!audioEl) {
      audioEl = document.createElement('audio');
      audioEl.id = `audio-${peerId}`;
      audioEl.autoplay = true;
      el.remoteAudios.appendChild(audioEl);
    }
    audioEl.srcObject = event.streams[0];
  };

  return pc;
}

// Socket: WebRTC Signaling
socket.on('voice-peer-joined', async ({ peerId }) => {
  const pc = createPeerConnection(peerId);
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  socket.emit('voice-offer', { targetPeerId: peerId, sdp: offer });
});

socket.on('voice-offer', async ({ callerPeerId, sdp }) => {
  const pc = createPeerConnection(callerPeerId);
  await pc.setRemoteDescription(new RTCSessionDescription(sdp));
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  socket.emit('voice-answer', { callerPeerId, sdp: answer });
});

socket.on('voice-answer', async ({ responderPeerId, sdp }) => {
  const pc = peerConnections[responderPeerId];
  if (pc) {
    await pc.setRemoteDescription(new RTCSessionDescription(sdp));
  }
});

socket.on('voice-ice-candidate', async ({ peerId, candidate }) => {
  const pc = peerConnections[peerId];
  if (pc && candidate) {
    try {
      await pc.addIceCandidate(new RTCIceCandidate(candidate));
    } catch (e) {
      console.warn('ICE error:', e);
    }
  }
});

socket.on('peer-left', ({ peerId }) => {
  if (peerConnections[peerId]) {
    peerConnections[peerId].close();
    delete peerConnections[peerId];
  }
  const audioEl = document.getElementById(`audio-${peerId}`);
  if (audioEl) audioEl.remove();
});

socket.on('user-voice-status', ({ userId, isMuted, isSpeaking }) => {
  const avatar = document.getElementById(`user-avatar-${userId}`);
  if (avatar) {
    if (isSpeaking) {
      avatar.classList.add('speaking');
    } else {
      avatar.classList.remove('speaking');
    }
  }
});

// UI Event Handlers: Create / Join Room
el.btnCreateRoom.addEventListener('click', () => {
  const username = el.createName.value.trim() || 'Kapitan';
  const discussTime = parseInt(el.createDiscussTime.value) || 60;
  const category = el.createCategory.value || 'all';

  currentUser.username = username;
  socket.emit('create-room', {
    username,
    settings: {
      readTime: 30,
      discussTime,
      category
    }
  });
});

el.btnJoinRoom.addEventListener('click', () => {
  const username = el.joinName.value.trim() || 'İştirakçı';
  const roomId = el.joinRoomCode.value.trim();

  if (!roomId) {
    alert('Zəhmət olmasa otaq kodunu daxil edin!');
    return;
  }

  currentUser.username = username;
  socket.emit('join-room', { roomId, username });
});

// Room Created / Joined
socket.on('connect', () => {
  currentUser.id = socket.id;
  if (currentUser.roomId && currentUser.username) {
    socket.emit('join-room', {
      roomId: currentUser.roomId,
      username: currentUser.username,
      isRejoin: true
    });
  }
});

socket.on('room-created', ({ roomId }) => {
  if (currentUser.roomId !== roomId) {
    el.chatMessages.innerHTML = '';
    renderedChatIds.clear();
  }
  currentUser.roomId = roomId;
  currentUser.isHost = true;
  el.roomCodeDisplay.textContent = roomId;
  showView('arena');
  initVoice();
});

socket.on('room-joined', ({ roomId, isHost }) => {
  if (currentUser.roomId !== roomId) {
    el.chatMessages.innerHTML = '';
    renderedChatIds.clear();
  }
  currentUser.roomId = roomId;
  currentUser.isHost = isHost;
  el.roomCodeDisplay.textContent = roomId;
  showView('arena');
  initVoice();
});

socket.on('error-msg', (msg) => {
  alert(msg);
});

// Copy Room Link to Clipboard
el.btnCopyCode.addEventListener('click', () => {
  const roomUrl = `${window.location.origin}/?room=${currentUser.roomId}`;
  const text = `🏆 ZƏKA ARENASI İntellektual Yarış!\nOtaq Kodu: ${currentUser.roomId}\nQoşulmaq üçün link: ${roomUrl}`;
  navigator.clipboard.writeText(text).then(() => {
    alert('Otaq kodu və link kopyalandı! Vatsapda komandanıza göndərə bilərsiniz.');
  });
});

// Microphone toggle click
el.btnMicToggle.addEventListener('click', toggleMicrophone);

// Format seconds into MM:SS
function formatTime(sec) {
  if (sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

// Timer Tick
socket.on('timer-tick', ({ remaining, total, gameState }) => {
  el.timerDisplay.textContent = formatTime(remaining);

  if (remaining <= 10 && remaining > 0) {
    el.timerDisplay.classList.add('warning');
    if (window.soundManager) window.soundManager.playTick();
  } else {
    el.timerDisplay.classList.remove('warning');
  }
});

socket.on('time-warning', ({ seconds }) => {
  if (window.soundManager) window.soundManager.playWarning();
});

// Phase Changes
socket.on('phase-change', ({ phase, duration, message }) => {
  if (phase === 'discussing') {
    el.phaseBadge.className = 'phase-pill discussing';
    el.phaseBadge.textContent = '🧠 Müzakirə və Cavablandırma';
    el.answerSection.style.display = 'block';
    el.answerInput.disabled = false;
    el.btnSubmitAnswer.disabled = false;
    el.answerInput.focus();
    if (window.soundManager) window.soundManager.playWarning();
  }
});

// Question Started
socket.on('question-started', ({ round, category, question, readTime, discussTime }) => {
  el.roundDisplay.textContent = `Sual #${round}`;
  el.questionCategory.textContent = `Mövzu: ${category.toUpperCase()}`;
  el.questionText.textContent = question;

  el.phaseBadge.className = 'phase-pill reading';
  el.phaseBadge.textContent = `📖 Sualı Oxuma Vaxtı (${readTime} san)`;
  el.timerDisplay.textContent = formatTime(readTime);
  el.timerDisplay.classList.remove('warning');

  // Reset inputs & boxes
  el.revealBox.style.display = 'none';
  el.answerSection.style.display = 'block';
  el.answerInput.value = '';
  el.answerStatus.textContent = '';
  el.answerInput.disabled = false;
  el.btnSubmitAnswer.disabled = false;

  // Sound: Gong
  if (window.soundManager) window.soundManager.playGong();
});

// Answer Recorded
socket.on('answer-recorded', ({ answer }) => {
  el.answerStatus.innerHTML = `<span style="color: #15803d; font-weight: 600;">✓ Cavabınız qeyd edildi: <b>${escapeHtml(answer)}</b></span>`;
});

// Answer Revealed
socket.on('answer-revealed', ({ correctAnswer, acceptableAnswers, explanation, evaluations, teamAnswer, isTeamCorrect }) => {
  el.phaseBadge.className = 'phase-pill revealing';
  el.phaseBadge.textContent = '🏆 Nəticə və İzah';
  el.revealBox.style.display = 'block';
  el.answerSection.style.display = 'none';

  el.correctAnswerText.textContent = correctAnswer;
  el.explanationText.textContent = explanation || '(Bu sual üçün əlavə qeyd yoxdur)';

  let accText = acceptableAnswers && acceptableAnswers.length > 1 ? ` (Qəbul olunan digər variantlar: ${acceptableAnswers.join(', ')})` : '';
  let evalHtml = '';
  if (Array.isArray(evaluations) && evaluations.length > 0) {
    evalHtml = `
      <div style="margin-top: 10px; padding-top: 8px; border-top: 1px solid #bae6fd; display: flex; flex-direction: column; gap: 6px;">
        <div style="font-size: 0.82rem; font-weight: 700; color: #0369a1;">İştirakçıların cavabları:</div>
        ${evaluations.map(ev => `
          <div style="font-size: 0.85rem; display: flex; justify-content: space-between; gap: 8px;">
            <span><b>${escapeHtml(ev.username)}:</b> ${escapeHtml(ev.submittedAnswer)}</span>
            <span style="color: ${ev.isCorrect ? '#15803d' : '#dc2626'}; font-weight: 700;">${ev.isCorrect ? '+1 xal ✓' : '0 xal ✗'}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  el.teamAnswerDisplay.innerHTML = `
    <div style="margin-top: 10px; padding: 12px; background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px;">
      <div><b>Komandanın cavabı:</b> <span style="color: ${isTeamCorrect ? '#15803d' : '#dc2626'}; font-weight: 700;">${escapeHtml(teamAnswer)} ${isTeamCorrect ? '✓ DÜZGÜNDÜR' : '✗ SƏHV'}</span></div>
      ${accText ? `<div style="font-size: 0.85rem; color: #0284c7; margin-top: 6px;">${accText}</div>` : ''}
      ${evalHtml}
    </div>
  `;

  if (window.soundManager) window.soundManager.playSuccess();
});

// Submit Answer
el.btnSubmitAnswer.addEventListener('click', submitAnswer);
el.answerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') submitAnswer();
});

function submitAnswer() {
  const ans = el.answerInput.value.trim();
  if (!ans) return;
  socket.emit('submit-answer', {
    answer: ans,
    isTeamAnswer: true,
    roomId: currentUser.roomId,
    username: currentUser.username
  });
}

// Host Buttons
el.btnStartGame.addEventListener('click', () => {
  socket.emit('start-game');
});

el.btnSkipReading.addEventListener('click', () => {
  socket.emit('skip-reading');
});

el.btnForceReveal.addEventListener('click', () => {
  socket.emit('force-reveal');
});

el.btnNextQuestion.addEventListener('click', () => {
  socket.emit('start-game');
});

// Full Room State Update
socket.on('room-update', (room) => {
  currentRoom = room;

  // Update Host visibility
  const isHost = socket.id === room.hostSocketId;
  currentUser.isHost = isHost;
  el.hostControls.style.display = isHost ? 'flex' : 'none';

  // Toggle button states based on game phase
  if (room.gameState === 'lobby') {
    el.btnStartGame.style.display = 'inline-block';
    el.btnSkipReading.style.display = 'none';
    el.btnForceReveal.style.display = 'none';
    el.btnNextQuestion.style.display = 'none';
  } else if (room.gameState === 'reading') {
    el.btnStartGame.style.display = 'none';
    el.btnSkipReading.style.display = isHost ? 'inline-block' : 'none';
    el.btnForceReveal.style.display = 'none';
    el.btnNextQuestion.style.display = 'none';
  } else if (room.gameState === 'discussing') {
    el.btnStartGame.style.display = 'none';
    el.btnSkipReading.style.display = 'none';
    el.btnForceReveal.style.display = isHost ? 'inline-block' : 'none';
    el.btnNextQuestion.style.display = 'none';
  } else if (room.gameState === 'revealing') {
    el.btnStartGame.style.display = 'none';
    el.btnSkipReading.style.display = 'none';
    el.btnForceReveal.style.display = 'none';
    el.btnNextQuestion.style.display = isHost ? 'inline-block' : 'none';
  }

  // Render User List
  el.userCountBadge.textContent = `${room.users.length} iştirakçı`;
  el.userList.innerHTML = room.users.map(u => `
    <div class="user-item">
      <div class="user-info">
        <div id="user-avatar-${u.id}" class="user-avatar ${u.isSpeaking ? 'speaking' : ''}">
          ${u.username.charAt(0).toUpperCase()}
        </div>
        <div>
          <div class="user-name">${escapeHtml(u.username)} ${u.isHost ? '👑' : ''}</div>
          <div style="font-size: 0.75rem; color: #0284c7;">${u.hasSubmitted ? '📝 Cavab verdi' : 'Gözləyir...'}</div>
        </div>
      </div>
      <div class="user-score">${u.score} xal</div>
    </div>
  `).join('');

  // Sync missed chat history (including system messages on join)
  if (Array.isArray(room.chatHistory)) {
    room.chatHistory.forEach(msg => renderChatBubble(msg));
  }
});

// Chat System
el.btnSendChat.addEventListener('click', sendChatMessage);
el.chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    sendChatMessage();
  }
});

function sendChatMessage() {
  const text = el.chatInput.value.trim();
  if (!text) return;
  socket.emit('send-chat', {
    text,
    roomId: currentUser.roomId,
    username: currentUser.username
  });
  el.chatInput.value = '';
}

socket.on('new-chat', (msg) => {
  renderChatBubble(msg);
});

function renderChatBubble(msg) {
  const msgKey = msg.id || `${msg.sender}-${msg.time}-${msg.text}`;
  if (renderedChatIds.has(msgKey)) return;
  renderedChatIds.add(msgKey);

  const div = document.createElement('div');
  div.className = `chat-bubble ${msg.system ? 'system' : ''}`;
  div.innerHTML = `
    <div class="meta">
      <span>${escapeHtml(msg.sender)} ${msg.isHost ? '👑' : ''}</span>
      <span>${msg.time}</span>
    </div>
    <div class="text">${escapeHtml(msg.text)}</div>
  `;
  el.chatMessages.appendChild(div);
  el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
}

// Question Bank Modal Handlers
el.btnOpenBank.addEventListener('click', () => {
  el.bankModal.classList.add('active');
  fetchStats();
});

el.btnCloseBank.addEventListener('click', () => {
  el.bankModal.classList.remove('active');
});

el.btnAddQuestion.addEventListener('click', () => {
  const q = el.newQText.value.trim();
  const a = el.newQAnswer.value.trim();
  const cat = el.newQCategory.value;
  const acc = el.newQAcceptable.value.trim();
  const exp = el.newQExplanation.value.trim();

  if (!q || !a) {
    alert('Zəhmət olmasa sual mətni və düzgün cavabı daxil edin!');
    return;
  }

  fetch('/api/questions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question: q,
      answer: a,
      category: cat,
      acceptable_answers: acc,
      explanation: exp
    })
  })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        alert('Yeni intellektual sual bazaya əlavə edildi!');
        el.newQText.value = '';
        el.newQAnswer.value = '';
        el.newQAcceptable.value = '';
        el.newQExplanation.value = '';
        fetchStats();
      }
    })
    .catch(e => alert('Əlavə edilərkən xəta baş verdi!'));
});

// Helper: Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
}
