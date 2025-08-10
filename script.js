function showMaskedEmail(email){
  const username = email.slice(0, email.indexOf('@'));
  const domain = email.slice(email.indexOf('@'));
  const maskedUsername = username[0] + "*".repeat(username.length - 2) + username[username.length - 1];

  return maskedUsername + domain;
}

function handleMaskEmail() {
  const emailInput = document.getElementById("emailInput").value;
  const masked = showMaskedEmail(emailInput);
  document.getElementById("maskedEmail").innerText =  masked;
  document.getElementById("emailInput").value = "";
}
