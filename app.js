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
    alert('ফোন নম্বর ১০ সংখ্যার হতে হবে');
    return;
  }
  showPage('waitPage');
}

function login() {
  var phone = document.getElementById('loginPhone').value.trim();
  var pass = document.getElementById('loginPass').value.trim();

  if (!phone || !pass) {
    alert('ফোন নম্বর আর পাসওয়ার্ড লিখুন');
    return;
  }
  document.getElementById('welcome').innerText = 'স্বাগতম 🙏';
  showPage('homePage');
}
