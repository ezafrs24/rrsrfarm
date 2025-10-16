// script.js — small interactions
document.addEventListener('DOMContentLoaded', function(){
  // Year insert
  const setYear = () => {
    const y = new Date().getFullYear();
    document.querySelectorAll('#year, #year-2, #year-3, #year-4, #year-5, #year-6').forEach(el => {
      if (el) el.textContent = y;
    });
  };
  setYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  navToggle && navToggle.addEventListener('click', function(){
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    if (nav.style.display === 'flex' || nav.style.display === '') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '10px';
    }
  });
});

// Contact form handler — no backend, so we just validate and open WA with message
function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !message) {
    alert('Mohon isi nama dan pesan.');
    return false;
  }

  // prepare WA message
  const waNumber = '6281234567890'; // GANTI DENGAN NOMORNYA
  let text = `Halo RR&SR FARM,%0A%0ANama: ${encodeURIComponent(name)}`;
  if (phone) text += `%0AWA/Telp: ${encodeURIComponent(phone)}`;
  if (email) text += `%0AEmail: ${encodeURIComponent(email)}`;
  text += `%0A%0APesan: ${encodeURIComponent(message)}`;

  const waLink = `https://wa.me/${waNumber}?text=${text}`;
  window.open(waLink, '_blank');

  return false;
}