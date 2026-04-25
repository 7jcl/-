// let teams = [];
// let currentIdx = 0;
// let timer;
// let timeLeft;

// const questions = {
//     "أعلام": ["🇸🇦 السعودية", "🇰🇼 الكويت", "🇪🇬 مصر", "🇶🇦 قطر", "🇯🇵 اليابان", "🇫🇷 فرنسا"],
//     "عملات": ["الريال", "الدينار", "الين", "اليورو", "البيزو"],
//     "رتب الحروف": ["ت م ل ن ا", "و د ل", "ح ا س ب", "ق ه و ه"],
//     "تحدي السرعة": ["اذكر 5 ألوان", "سمِّ 3 دول بحرف السين", "قل 'خيط حيرير' 5 مرات"],
//     "قلد الرقصة": ["رقصة العرضة", "حركة الروبوت", "قفزة الكنغر"],
//     "لغز لمتنا": ["شيء يطير بلا أجنحة؟", "ما هو الشيء الذي لا يبرد في الثلاجة؟"]
// };

// function addNewTeam() {
//     const name = document.getElementById('team-name').value;
//     if(name) {
//         teams.push({ name: name, score: 0 });
//         document.getElementById('team-name').value = '';
//         updateLeaderboard();
//     }
// }

// function updateLeaderboard() {
//     const lb = document.getElementById('teams-leaderboard');
//     // ترتيب الأفرقة حسب النقاط (الأعلى فوق)
//     const sorted = [...teams].sort((a,b) => b.score - a.score);
//     lb.innerHTML = sorted.map((t, i) => `
//         <div class="leaderboard-item ${teams.indexOf(t) === currentIdx ? 'active' : ''}">
//             <span>${i+1}. ${t.name}</span>
//             <span>${t.score} نقطة</span>
//         </div>
//     `).join('');
// }

// function openGame(gameName) {
//     if(teams.length === 0) return alert("سجلي فريقاً أولاً!");
    
//     document.getElementById('modal-title').innerText = gameName;
//     document.getElementById('game-modal').classList.remove('hidden');
    
//     // اختيار سؤال عشوائي
//     const list = questions[gameName] || ["تحدي جديد!"];
//     document.getElementById('challenge-text').innerText = list[Math.floor(Math.random()*list.length)];
    
//     timeLeft = (gameName === 'تحدي السرعة') ? 30 : 60;
//     startTimer();
// }

// function startTimer() {
//     clearInterval(timer);
//     timer = setInterval(() => {
//         timeLeft--;
//         document.getElementById('timer').innerText = `00:${timeLeft.toString().padStart(2, '0')}`;
//         if(timeLeft <= 0) { clearInterval(timer); alert("انتهى الوقت!"); }
//     }, 1000);
// }

// function recordPoint(isWin) {
//     if(isWin) teams[currentIdx].score += 10;
//     clearInterval(timer);
//     document.getElementById('game-modal').classList.add('hidden');
    
//     // انتقال الدور للفريق التالي
//     currentIdx = (currentIdx + 1) % teams.length;
//     updateLeaderboard();
// }