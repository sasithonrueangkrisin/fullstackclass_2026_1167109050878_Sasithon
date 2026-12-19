const form = document.getElementById('contactForm');
const requiredFields = [...form.querySelectorAll('[required]')];

form.addEventListener('submit', (event) => {
  event.preventDefault();

  requiredFields.forEach((field) => {
    field.setCustomValidity(field.value.trim() ? '' : 'กรุณากรอกข้อมูลนี้');
  });

  if (!form.reportValidity()) return;

  alert('ส่งข้อความเสร็จสิ้น');
  form.reset();
});

requiredFields.forEach((field) => {
  field.addEventListener('input', () => field.setCustomValidity(''));
});
