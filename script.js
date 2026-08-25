document.getElementById('passwordForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const length = parseInt(document.getElementById('length').value, 10 );
  const includeUppercase = document.getElementById('includeUppercase').checked;
  const includeLowercase = document.getElementById('includeLowercase').checked;
  const includeNumbers = document.getElementById('includeNumbers').checked;
  const includeSymbols = document.getElementById('includeSymbols').checked;

  const password = generatePassword(length, {
    includeUppercase,
    includeLowercase,
    includeNumbers,
    includeSymbols,
  });

  document.getElementById('generatedPassword').textContent = password;
});

function generatePassword(length, options) {
  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const numberChars = '0123456789';
  const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let characters = '';
  if (options.includeUppercase) characters += uppercaseChars;
  if (options.includeLowercase) characters += lowercaseChars;
  if (options.includeNumbers) characters += numberChars;
  if (options.includeSymbols) characters += symbolChars;

  if (characters === '') {
    alert('Cocher au moins une case.');
    return '';
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex]
  }

  return password;
}

document.getElementById('copyButton').addEventListener('click', copyPassword);

function copyPassword() {
  const password = document.getElementById('generatedPassword').textContent;
  const feedback = document.getElementById('copyFeedback');

  if (!password) {
    feedback.textContent = 'Aucun mot de passe à copier.';
    return;
  }

  navigator.clipboard.writeText(password)
    .then(() => {
      feedback.textContent = 'Password copié !';
      setTimeout(() => { feedbackback.textContent = ''; }, 2000);
    })
    .catch(() => {
      feedback.textContent = 'Erreur lors de la copie';
    })
}