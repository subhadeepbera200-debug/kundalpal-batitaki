function showPage(id) {
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.add('hidden');
  });
  document.getElementById(id).classList.remove('hidden');
}

function join() {
  var name = document.getElementById('joinName').value.trim();
  var phone = document.getElementById('joinPhone').value.trim();
  var pass = document.getElementById('joinPass').value.trim();
  var para = document.getElementById('joinPara').value;
  var neighbour = document.getElementById('joinNeighbour').value.trim();

  if (!name || !phone || !pass || !para || !neighbour) {
    alert('সব ঘর পূরণ করুন');
    return;
  }
  if (phone.length !== 10) {
    alert('❌ ফোন নম্বর ভুল, ১০ সংখ্যার হতে হবে');
    return;
  }
  var users = JSON.parse(localStorage.getItem('users') || '{}');
  if (users[phone]) {
    alert('❌ এই ফোন নম্বর দিয়ে আগেই অ্যাকাউন্ট আছে');
    return;
  }
  users[phone] = { name: name, pass: pass, para: para };
  localStorage.setItem('users', JSON.stringify(users));
  showPage('waitPage');
}

function login() {
  var phone = document.getElementById('loginPhone').value.trim();
  var pass = document.getElementById('loginPass').value.trim();
  var users = JSON.parse(localStorage.getItem('users') || '{}');
  var user = users[phone];

  if (!user || user.pass !== pass) {
    alert('❌ ফোন নম্বর বা পাসওয়ার্ড ভুল');
    return;
  }
  document.getElementById('welcome').innerText = 'স্বাগতম, ' + user.name + ' 🙏';
  showPage('homePage');
}
