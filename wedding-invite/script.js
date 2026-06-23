const weddingDate = new Date('2026-10-02T15:30:00+04:00');

function declension(number, words) {
  const n = Math.abs(number) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return words[2];
  if (n1 > 1 && n1 < 5) return words[1];
  if (n1 === 1) return words[0];
  return words[2];
}

function updateCountdown() {
  const now = new Date();
  const diff = Math.max(0, weddingDate - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

  const labels = document.querySelectorAll('#countdown span');
  labels[0].textContent = declension(days, ['день', 'дня', 'дней']);
  labels[1].textContent = declension(hours, ['час', 'часа', 'часов']);
  labels[2].textContent = declension(minutes, ['минута', 'минуты', 'минут']);
  labels[3].textContent = declension(seconds, ['секунда', 'секунды', 'секунд']);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const form = document.getElementById('rsvpForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name')?.trim();
  const status = data.get('status');
  const comment = data.get('comment')?.trim();

  const lines = [
    'Здравствуйте! Это ответ на приглашение на свадьбу Кристины и Павла.',
    `Имя: ${name}`,
    `Ответ: ${status}`,
  ];

  if (comment) lines.push(`Комментарий: ${comment}`);

  const message = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/79277939273?text=${message}`, '_blank', 'noopener');
});
