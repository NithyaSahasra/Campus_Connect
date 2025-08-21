const emailForm = document.getElementById('emailForm');
const otpForm = document.getElementById('otpForm');
const resendOtpBtn = document.getElementById('resendOtp');

let generatedOtp = '';
let userEmail = '';

function generateOtp() {
  generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
  console.log('Generated OTP (for testing):', generatedOtp);
  alert(`OTP sent to ${userEmail}: ${generatedOtp}`);
}

emailForm.addEventListener('submit', function(e) {
  e.preventDefault();
  userEmail = document.getElementById('email').value;

  // Validate IIT ISM email
  if (!userEmail.endsWith('@iitism.ac.in')) {
    alert('Please enter a valid @iitism.ac.in email.');
    return;
  }

  // Send OTP
  generateOtp();

  // Switch forms
  emailForm.style.display = 'none';
  otpForm.style.display = 'block';
});

otpForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const enteredOtp = document.getElementById('otp').value;

  if (enteredOtp === generatedOtp) {
    alert('OTP verified! Redirecting to main page...');
    window.location.href = 'admin.html';
  } else {
    alert('Incorrect OTP. Please try again.');
  }
});



