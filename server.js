const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');
const questionBank = require('./data/questionBank');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory active rooms
const rooms = {};

// Clean text for answer comparison
function normalizeAnswer(str) {
  if (!str) return '';
  return str
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLowerCase()
    .replace(/\u0307/g, '')
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"?]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function checkAnswerMatch(userAnswer, correctQuestion) {
  if (!userAnswer || !correctQuestion) return false;
  const normUser = normalizeAnswer(userAnswer);
  const normCorrect = normalizeAnswer(correctQuestion.answer);

  if (normUser === normCorrect) return true;
  if (normUser.length > 2 && (normCorrect.includes(normUser) || normUser.includes(normCorrect))) {
    return true;
  }

  if (correctQuestion.acceptable_answers && Array.isArray(correctQuestion.acceptable_answers)) {
    for (const acc of correctQuestion.acceptable_answers) {
      const normAcc = normalizeAnswer(acc);
      if (normUser === normAcc) return true;
      if (normUser.length > 2 && (normAcc.includes(normUser) || normUser.includes(normAcc))) {
        return true;
      }
    }
  }

  return false;
}

// Room management helpers
function getRoomPublicState(room) {
  return {
    id: room.id,
    hostSocketId: room.hostSocketId,
    settings: room.settings,
    gameState: room.gameState,
    timerRemaining: room.timerRemaining,
    timerTotal: room.timerTotal,
    currentQuestionIndex: room.currentQuestionIndex,
    currentQuestion: room.currentQuestion ? {
      id: room.currentQuestion.id,
      category: room.currentQuestion.category,
      question: room.currentQuestion.question,
      // Hide answer until revealed!
      answer: room.gameState === 'revealing' ? room.currentQuestion.answer : null,
      acceptable_answers: room.gameState === 'revealing' ? room.currentQuestion.acceptable_answers : null,
      explanation: room.gameState === 'revealing' ? room.currentQuestion.explanation : null
    } : null,
    users: Object.values(room.users).map(u => ({
      id: u.id,
      username: u.username,
      isHost: u.id === room.hostSocketId,
      isMuted: u.isMuted,
      isSpeaking: u.isSpeaking,
      score: u.score,
      hasSubmitted: Boolean(u.answer && u.answer.trim().length > 0)
    })),
    teamAnswer: room.teamAnswer || '',
    chatHistory: room.chatHistory.slice(-50)
  };
}

function broadcastRoomUpdate(roomId) {
  const room = rooms[roomId];
  if (!room) return;
  io.to(roomId).emit('room-update', getRoomPublicState(room));
}

function startTimer(roomId, duration, onTick, onComplete) {
  const room = rooms[roomId];
  if (!room) return;

  if (room.timerInterval) {
    clearInterval(room.timerInterval);
    room.timerInterval = null;
  }

  room.timerRemaining = duration;
  room.timerTotal = duration;

  room.timerInterval = setInterval(() => {
    if (!rooms[roomId]) {
      clearInterval(room.timerInterval);
      return;
    }
    room.timerRemaining--;

    io.to(roomId).emit('timer-tick', {
      remaining: room.timerRemaining,
      total: room.timerTotal,
      gameState: room.gameState
    });

    if (onTick) onTick(room.timerRemaining);

    if (room.timerRemaining <= 0) {
      clearInterval(room.timerInterval);
      room.timerInterval = null;
      if (onComplete) onComplete();
    }
  }, 1000);
}

function proceedToDiscussion(roomId) {
  const room = rooms[roomId];
  if (!room) return;

  room.gameState = 'discussing';
  const discussDuration = room.settings.discussTime || 60; // 1, 2, 3, 4, or 5 min (in seconds)

  io.to(roomId).emit('phase-change', {
    phase: 'discussing',
    duration: discussDuration,
    message: 'Müzakirə və Cavablandırma Mərhələsi başladı! Komandanızla cavabı müəyyənləşdirin.'
  });
  broadcastRoomUpdate(roomId);

  startTimer(roomId, discussDuration, (remaining) => {
    if (remaining === 10) {
      io.to(roomId).emit('time-warning', { seconds: 10 });
    }
  }, () => {
    // Time is up! Reveal answer
    revealRoomAnswer(roomId);
  });
}

function revealRoomAnswer(roomId) {
  const room = rooms[roomId];
  if (!room || room.gameState === 'revealing') return;

  if (room.timerInterval) {
    clearInterval(room.timerInterval);
    room.timerInterval = null;
  }

  room.gameState = 'revealing';

  // Evaluate answers
  const q = room.currentQuestion;
  const evaluations = [];

  Object.values(room.users).forEach(u => {
    const isCorrect = checkAnswerMatch(u.answer, q);
    if (isCorrect) {
      u.score += 1;
    }
    evaluations.push({
      userId: u.id,
      username: u.username,
      submittedAnswer: u.answer || '(Cavab yazılmadı)',
      isCorrect
    });
  });

  // Also check team shared answer
  const isTeamCorrect = checkAnswerMatch(room.teamAnswer, q);

  io.to(roomId).emit('answer-revealed', {
    correctAnswer: q ? q.answer : '',
    acceptableAnswers: q ? q.acceptable_answers : [],
    explanation: q ? q.explanation : '',
    evaluations,
    teamAnswer: room.teamAnswer || '(Boş qaldı)',
    isTeamCorrect
  });

  broadcastRoomUpdate(roomId);
}

// Socket.IO event handlers
io.on('connection', (socket) => {
  console.log(`Yeni bağlantı: ${socket.id}`);

  // Create room
  socket.on('create-room', ({ username, settings }) => {
    const roomId = 'ZKA-' + Math.floor(1000 + Math.random() * 9000);
    const discussSec = settings && settings.discussTime ? parseInt(settings.discussTime) : 60;
    const readSec = settings && settings.readTime ? parseInt(settings.readTime) : 30;
    const category = settings && settings.category ? settings.category : 'all';

    rooms[roomId] = {
      id: roomId,
      hostSocketId: socket.id,
      settings: {
        readTime: readSec,
        discussTime: discussSec, // 60, 120, 180, 240, 300
        category
      },
      gameState: 'lobby',
      timerRemaining: 0,
      timerTotal: 0,
      timerInterval: null,
      currentQuestion: null,
      currentQuestionIndex: 0,
      usedQuestionIds: [],
      users: {
        [socket.id]: {
          id: socket.id,
          username: username || 'Kapitan',
          isMuted: true,
          isSpeaking: false,
          score: 0,
          answer: ''
        }
      },
      teamAnswer: '',
      chatHistory: [
        {
          id: `sys-${Date.now()}-init`,
          sender: 'Sistem',
          text: `Otaq yaradıldı! Otaq kodu: ${roomId}. Dostlarınız bu kodla qoşula bilər.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          system: true
        }
      ]
    };

    socket.join(roomId);
    socket.roomId = roomId;
    socket.username = username || 'Kapitan';

    socket.emit('room-created', { roomId, isHost: true });
    broadcastRoomUpdate(roomId);
  });

  // Join existing room
  socket.on('join-room', ({ roomId, username, isRejoin }) => {
    const targetRoomId = roomId ? roomId.trim().toUpperCase() : '';
    const room = rooms[targetRoomId];

    if (!room) {
      if (!isRejoin) {
        socket.emit('error-msg', 'Bu kodla otaq tapılmadı! Zəhmət olmasa kodu düzgün daxil edin.');
      }
      return;
    }

    // Remove stale user entry with same username on rejoin
    if (isRejoin && username) {
      for (const [oldId, u] of Object.entries(room.users)) {
        if (u.username === username && oldId !== socket.id) {
          const wasHost = room.hostSocketId === oldId;
          const oldScore = u.score;
          delete room.users[oldId];
          if (wasHost) room.hostSocketId = socket.id;
          room.users[socket.id] = {
            id: socket.id,
            username,
            isMuted: true,
            isSpeaking: false,
            score: oldScore || 0,
            answer: u.answer || ''
          };
          break;
        }
      }
    }

    if (!room.users[socket.id]) {
      room.users[socket.id] = {
        id: socket.id,
        username: username || `İştirakçı ${Object.keys(room.users).length + 1}`,
        isMuted: true,
        isSpeaking: false,
        score: 0,
        answer: ''
      };
    }

    socket.join(targetRoomId);
    socket.roomId = targetRoomId;
    socket.username = room.users[socket.id].username;

    if (!isRejoin) {
      const joinMsg = {
        id: `sys-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'Sistem',
        text: `${socket.username} otağa daxil oldu.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        system: true
      };
      room.chatHistory.push(joinMsg);
      io.to(targetRoomId).emit('new-chat', joinMsg);
    }

    socket.emit('room-joined', { roomId: targetRoomId, isHost: room.hostSocketId === socket.id });
    // Notify existing peers for WebRTC
    socket.to(targetRoomId).emit('peer-joined', { peerId: socket.id, username: socket.username });
    broadcastRoomUpdate(targetRoomId);
  });

  // Update Room Settings (Host only)
  socket.on('update-settings', (newSettings) => {
    const room = rooms[socket.roomId];
    if (!room || room.hostSocketId !== socket.id) return;

    if (newSettings.discussTime) {
      room.settings.discussTime = parseInt(newSettings.discussTime);
    }
    if (newSettings.readTime) {
      room.settings.readTime = parseInt(newSettings.readTime);
    }
    if (newSettings.category) {
      room.settings.category = newSettings.category;
    }

    room.chatHistory.push({
      id: `sys-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'Sistem',
      text: `Otaq parametrləri yeniləndi: Müzakirə vaxtı ${room.settings.discussTime / 60} dəqiqə, Mövzu: ${room.settings.category.toUpperCase()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      system: true
    });

    broadcastRoomUpdate(socket.roomId);
  });

  // Start question / game (Host only)
  socket.on('start-game', () => {
    const room = rooms[socket.roomId];
    if (!room || room.hostSocketId !== socket.id) return;

    // Pick random question
    const q = questionBank.getRandomQuestion(room.settings.category, room.usedQuestionIds);
    if (!q) {
      socket.emit('error-msg', 'Seçilmiş mövzuda sual qalmadı!');
      return;
    }

    room.usedQuestionIds.push(q.id);
    room.currentQuestion = q;
    room.currentQuestionIndex++;
    room.gameState = 'reading';
    room.teamAnswer = '';

    // Clear previous round answers
    Object.values(room.users).forEach(u => {
      u.answer = '';
    });

    const readSec = room.settings.readTime || 30; // 30 seconds reading time as requested!

    io.to(room.id).emit('question-started', {
      round: room.currentQuestionIndex,
      category: q.category,
      question: q.question,
      readTime: readSec,
      discussTime: room.settings.discussTime
    });

    broadcastRoomUpdate(room.id);

    startTimer(room.id, readSec, null, () => {
      // Once reading is done, automatic switch to discussion!
      proceedToDiscussion(room.id);
    });
  });

  // Skip reading phase early (Host can skip straight to discussion if team is ready)
  socket.on('skip-reading', () => {
    const room = rooms[socket.roomId];
    if (!room || room.hostSocketId !== socket.id || room.gameState !== 'reading') return;
    proceedToDiscussion(room.id);
  });

  // Submit Answer
  socket.on('submit-answer', ({ answer, isTeamAnswer, roomId, username }) => {
    if (!answer || !answer.trim()) return;

    const targetRoomId = socket.roomId || (roomId ? roomId.trim().toUpperCase() : '');
    const room = rooms[targetRoomId];
    if (!room || (room.gameState !== 'discussing' && room.gameState !== 'reading')) return;

    if (socket.roomId !== targetRoomId) {
      socket.join(targetRoomId);
      socket.roomId = targetRoomId;
    }
    if (!socket.username && username) {
      socket.username = username;
    }
    if (!room.users[socket.id]) {
      room.users[socket.id] = {
        id: socket.id,
        username: socket.username || username || 'İştirakçı',
        isMuted: true,
        isSpeaking: false,
        score: 0,
        answer: ''
      };
    }

    const cleanAns = answer.trim();
    room.users[socket.id].answer = cleanAns;

    // If marked as team answer or submitted by captain
    if (isTeamAnswer || room.hostSocketId === socket.id || !room.teamAnswer) {
      room.teamAnswer = cleanAns;
    }

    socket.emit('answer-recorded', { answer: cleanAns });
    broadcastRoomUpdate(room.id);
  });

  // Manual Reveal Answer (Host can finish early)
  socket.on('force-reveal', () => {
    const room = rooms[socket.roomId];
    if (!room || room.hostSocketId !== socket.id) return;
    revealRoomAnswer(room.id);
  });

  // Next Question
  socket.on('next-question', () => {
    const room = rooms[socket.roomId];
    if (!room || room.hostSocketId !== socket.id) return;
    socket.emit('ready-for-next');
  });

  // Chat message
  socket.on('send-chat', ({ text, roomId, username }) => {
    if (!text || !text.trim()) return;

    // Recover room attachment if socket reconnected
    const targetRoomId = socket.roomId || (roomId ? roomId.trim().toUpperCase() : '');
    const room = rooms[targetRoomId];
    if (!room) {
      socket.emit('error-msg', 'Otaq bağlantısı tapılmadı. Səhifəni yeniləyib otağa yenidən qoşulun.');
      return;
    }

    if (socket.roomId !== targetRoomId) {
      socket.join(targetRoomId);
      socket.roomId = targetRoomId;
    }
    if (!socket.username && username) {
      socket.username = username;
    }
    if (!room.users[socket.id]) {
      room.users[socket.id] = {
        id: socket.id,
        username: socket.username || username || 'İştirakçı',
        isMuted: true,
        isSpeaking: false,
        score: 0,
        answer: ''
      };
      broadcastRoomUpdate(targetRoomId);
    }

    const msg = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      sender: socket.username || username || 'Anonim',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isHost: room.hostSocketId === socket.id,
      userId: socket.id
    };

    room.chatHistory.push(msg);
    if (room.chatHistory.length > 200) {
      room.chatHistory = room.chatHistory.slice(-100);
    }
    io.to(room.id).emit('new-chat', msg);
  });

  // --- WebRTC Voice Chat Signaling ---
  socket.on('voice-join', () => {
    if (!socket.roomId) return;
    // Tell other peers in room to connect with this new peer
    socket.to(socket.roomId).emit('voice-peer-joined', { peerId: socket.id, username: socket.username });
  });

  socket.on('voice-offer', ({ targetPeerId, sdp }) => {
    io.to(targetPeerId).emit('voice-offer', {
      callerPeerId: socket.id,
      sdp,
      username: socket.username
    });
  });

  socket.on('voice-answer', ({ callerPeerId, sdp }) => {
    io.to(callerPeerId).emit('voice-answer', {
      responderPeerId: socket.id,
      sdp
    });
  });

  socket.on('voice-ice-candidate', ({ targetPeerId, candidate }) => {
    io.to(targetPeerId).emit('voice-ice-candidate', {
      peerId: socket.id,
      candidate
    });
  });

  socket.on('voice-mute-toggle', ({ isMuted }) => {
    const room = rooms[socket.roomId];
    if (!room || !room.users[socket.id]) return;

    room.users[socket.id].isMuted = isMuted;
    io.to(room.id).emit('user-voice-status', {
      userId: socket.id,
      isMuted,
      isSpeaking: false
    });
  });

  socket.on('voice-speaking-status', ({ isSpeaking }) => {
    const room = rooms[socket.roomId];
    if (!room || !room.users[socket.id]) return;

    room.users[socket.id].isSpeaking = isSpeaking;
    io.to(room.id).emit('user-voice-status', {
      userId: socket.id,
      isMuted: room.users[socket.id].isMuted,
      isSpeaking
    });
  });

  // Disconnection
  socket.on('disconnect', () => {
    console.log(`Bağlantı kəsildi: ${socket.id}`);
    const roomId = socket.roomId;
    if (!roomId || !rooms[roomId]) return;

    const room = rooms[roomId];
    const departingUser = room.users[socket.id];
    delete room.users[socket.id];

    // Inform remaining peers for WebRTC cleanup
    socket.to(roomId).emit('peer-left', { peerId: socket.id });

    if (departingUser) {
      const leaveMsg = {
        id: `sys-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'Sistem',
        text: `${departingUser.username} otaqdan ayrıldı.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        system: true
      };
      room.chatHistory.push(leaveMsg);
      io.to(roomId).emit('new-chat', leaveMsg);
    }

    const remainingUserIds = Object.keys(room.users);
    if (remainingUserIds.length === 0) {
      // Clean up empty room
      if (room.timerInterval) clearInterval(room.timerInterval);
      delete rooms[roomId];
      console.log(`Otaq bağlandı: ${roomId}`);
    } else {
      // Transfer host if host left
      if (room.hostSocketId === socket.id) {
        room.hostSocketId = remainingUserIds[0];
        room.chatHistory.push({
          id: `sys-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'Sistem',
          text: `Yeni otaq rəhbəri (Kapitan): ${room.users[room.hostSocketId].username}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          system: true
        });
      }
      broadcastRoomUpdate(roomId);
    }
  });
});

// REST API
app.get('/api/stats', (req, res) => {
  const all = questionBank.getAllQuestions();
  const counts = {
    total: all.length,
    idman: all.filter(q => q.category === 'idman').length,
    film: all.filter(q => q.category === 'film').length,
    musiqi: all.filter(q => q.category === 'musiqi').length,
    mifologiya: all.filter(q => q.category === 'mifologiya').length,
    qarisiq: all.filter(q => q.category === 'qarisiq').length
  };
  res.json(counts);
});

app.get('/api/questions', (req, res) => {
  const all = questionBank.getAllQuestions();
  res.json(all);
});

app.post('/api/questions', (req, res) => {
  const { question, answer, category, acceptable_answers, explanation } = req.body;
  if (!question || !answer) {
    return res.status(400).json({ error: 'Sual və cavab tələb olunur!' });
  }
  const created = questionBank.addQuestion({
    question,
    answer,
    category: category || 'qarisiq',
    acceptable_answers: acceptable_answers ? acceptable_answers.split(',').map(s=>s.trim()) : [answer],
    explanation: explanation || ''
  });
  res.json({ success: true, question: created });
});

app.post('/api/questions/bulk', (req, res) => {
  const { questions } = req.body;
  if (!Array.isArray(questions)) {
    return res.status(400).json({ error: 'Sual siyahısı massiv olmalıdır!' });
  }
  const count = questionBank.addBulkQuestions(questions);
  res.json({ success: true, count });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`ZƏKA ARENASI İntellektual Platforması işə düşdü!`);
  console.log(`Lokal ünvan: http://localhost:${PORT}`);
  console.log(`Şəbəkə ünvanı (eyni Wi-Fi/IP): http://0.0.0.0:${PORT}`);
  console.log(`====================================================`);
});
