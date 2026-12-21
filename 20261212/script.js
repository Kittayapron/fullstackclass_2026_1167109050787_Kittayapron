const darkBtn = document.getElementById('darkBtn');
const barBtn = document.getElementById('barBtn');
const printBtn = document.getElementById('printBtn');
const bgLayer = document.getElementById('bgLayer');

darkBtn.onclick = () => {
  const isDark = document.body.classList.toggle('dark');
  darkBtn.textContent = isDark ? '☀️ โหมดพาสเทลกลางวัน' : '🌙 โหมดพาสเทลกลางคืน';
};

barBtn.onclick = () => {
  const isBarsOn = document.body.classList.toggle('bars-on');
  barBtn.textContent = isBarsOn ? '📊 ซ่อนระดับทักษะ' : '📊 แสดงระดับทักษะ';
};

printBtn.onclick = () => window.print();

// 1. สร้างอีโมจิพื้นหลังที่บีบๆ จิ้มๆ ได้ (รวมธีมขนม/น่ารัก + คอมพิวเตอร์)
const poolEmojis = ['🍰', '🍓', '🌸', '🐱', '🎀', '🧁', '💻', '⌨️', '🖱️', '💾', '🖥️', '✨'];
const spots = [
  { top: '7%',  left: '4%' },
  { top: '15%', right: '5%' },
  { top: '31%', left: '3%' },
  { top: '46%', right: '3%' },
  { top: '65%', left: '5%' },
  { top: '80%', right: '5%' },
  { top: '89%', left: '12%' },
  { top: '9%',  left: '48%' }
];

spots.forEach((pos, idx) => {
  const el = document.createElement('span');
  el.className = 'bg-emoji';
  el.textContent = poolEmojis[idx % poolEmojis.length];
  Object.assign(el.style, pos);
  el.style.animationDelay = `${(idx * 0.65).toFixed(2)}s`;

  el.addEventListener('click', (e) => {
    // บีบเด้งดึ๋ง
    el.classList.remove('squish');
    void el.offsetWidth;
    el.classList.add('squish');

    // สุ่มเปลี่ยนอีโมจิตัวใหม่ให้ด้วยเวลาจิ้ม
    const nextList = poolEmojis.filter(item => item !== el.textContent);
    el.textContent = nextList[Math.floor(Math.random() * nextList.length)];

    // สร้างประกายเล็กๆ กระจายรอบจุดที่จิ้ม
    const sparks = ['✨', '💖', '⌨️', '🌟'];
    for (let i = 0; i < 4; i++) {
      const sp = document.createElement('span');
      sp.className = 'spark';
      sp.textContent = sparks[(idx + i) % sparks.length];
      const angle = (Math.PI * 2 * i) / 4 + Math.random() * 0.5;
      const dist = 28 + Math.random() * 20;
      sp.style.left = `${e.clientX}px`;
      sp.style.top = `${e.clientY}px`;
      sp.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      sp.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 680);
    }
  });

  bgLayer.appendChild(el);
});

// 2. ฝนดาวตกแบบเบาๆ พอประมาณ (ปล่อยทุก ~1.3 วินาที และจำกัดจำนวนบนจอ)
const fallingItems = ['✨', '⭐', '🌟', '💫', '💻', '⌨️', '🖱️'];
let activeStars = 0;

function spawnStar() {
  if (document.hidden || activeStars >= 9) return;
  activeStars++;

  const star = document.createElement('span');
  star.className = 'star-rain';
  star.textContent = fallingItems[Math.floor(Math.random() * fallingItems.length)];
  star.style.left = `${Math.random() * 96}%`;
  star.style.fontSize = `${14 + Math.random() * 10}px`;

  const duration = 5.5 + Math.random() * 3.5; // ตกช้าๆ ละมุนๆ 5.5 - 9 วิ
  star.style.animationDuration = `${duration}s`;

  document.body.appendChild(star);

  setTimeout(() => {
    star.remove();
    activeStars--;
  }, duration * 1000 + 100);
}

// เริ่มโปรยเบาๆ ตอนเปิดหน้าเว็บ
setTimeout(spawnStar, 400);
setTimeout(spawnStar, 1400);
setInterval(spawnStar, 1350);

// ===================== ฟอร์มติดต่อ (Contact Me) =====================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('contactName');
const emailInput = document.getElementById('contactEmail');
const topicSelect = document.getElementById('contactTopic');
const messageInput = document.getElementById('contactMessage');
const msgCount = document.getElementById('msgCount');
const formError = document.getElementById('formError');
const resetBtn = document.getElementById('resetBtn');
const sentList = document.getElementById('sentList');

const MAX_MESSAGE = 200;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function updateCount() {
  msgCount.textContent = messageInput.value.length;
}

function showError(text, field) {
  formError.textContent = text;
  formError.classList.add('show');
  [nameInput, emailInput, topicSelect, messageInput].forEach(el => el.classList.remove('invalid'));
  if (field) {
    field.classList.add('invalid');
    field.focus();
  }
}

function clearError() {
  formError.classList.remove('show');
  [nameInput, emailInput, topicSelect, messageInput].forEach(el => el.classList.remove('invalid'));
}

// ตรวจสอบข้อมูลว่ากรอกครบถ้วนและถูกต้องหรือไม่ (คืนค่า true ถ้าผ่าน)
function validateForm() {
  if (nameInput.value.trim() === '') {
    showError('กรุณากรอกชื่อ (Please enter your name).', nameInput);
    return false;
  }
  if (emailInput.value.trim() === '') {
    showError('กรุณากรอกอีเมล (Please enter your email).', emailInput);
    return false;
  }
  if (!emailPattern.test(emailInput.value.trim())) {
    showError('กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (Please enter a valid email address).', emailInput);
    return false;
  }
  if (topicSelect.value === '') {
    showError('กรุณาเลือกหัวข้อ (Please select a topic).', topicSelect);
    return false;
  }
  if (messageInput.value.trim() === '') {
    showError('กรุณากรอกข้อความ (Please write your message).', messageInput);
    return false;
  }
  clearError();
  return true;
}

function addSentMessage(data) {
  const empty = sentList.querySelector('.sent-empty');
  if (empty) empty.remove();

  const item = document.createElement('div');
  item.className = 'sent-item';

  const head = document.createElement('div');
  head.className = 'sent-head';

  const who = document.createElement('span');
  who.textContent = `${data.name} (${data.email})`;

  const topic = document.createElement('span');
  topic.className = 'sent-topic';
  topic.textContent = data.topic;

  head.append(who, topic);

  const msg = document.createElement('div');
  msg.className = 'sent-msg';
  msg.textContent = data.message;

  item.append(head, msg);
  sentList.prepend(item);
}

messageInput.addEventListener('input', updateCount);

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    topic: topicSelect.value,
    message: messageInput.value.trim()
  };

  alert(`ส่งข้อความเสร็จสิ้น\n\nส่งข้อความจาก ${data.name} ในหัวข้อ "${data.topic}" เรียบร้อยแล้ว`);

  addSentMessage(data);
  contactForm.reset();
  updateCount();
});

resetBtn.addEventListener('click', () => {
  // type="reset" จะล้างช่องให้เอง ที่นี่แค่เคลียร์ข้อความแจ้งเตือนและตัวนับ
  clearError();
  setTimeout(updateCount, 0);
});
