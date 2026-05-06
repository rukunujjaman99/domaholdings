












// 









// contact page js 
function selectRange(btn) {
  document.querySelectorAll('.range-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}
function submitForm() {
  // Animate form out, success in
  const fv = document.getElementById('form-view');
  const sv = document.getElementById('success-view');
  fv.style.opacity = '0';
  fv.style.transform = 'translateY(20px)';
  fv.style.transition = 'opacity .4s ease, transform .4s ease';
  setTimeout(() => {
    fv.style.display = 'none';
    sv.style.display = 'block';
    sv.style.opacity = '0';
    sv.style.transform = 'translateY(20px)';
    sv.style.transition = 'opacity .5s ease, transform .5s ease';
    requestAnimationFrame(() => { sv.style.opacity = '1'; sv.style.transform = 'translateY(0)'; });
  }, 420);
}