const radios = document.querySelectorAll('.radio');

    radios.forEach(radio => {
      radio.addEventListener('click', () => {
        radios.forEach(r => r.classList.remove('active'));
        radio.classList.add('active');
      });
    });

    const cardBtn = document.getElementById('cardBtn');
    const gpayBtn = document.getElementById('gpayBtn');

    cardBtn.addEventListener('click', () => {
      cardBtn.classList.add('active');
      gpayBtn.classList.remove('active');
    });

    gpayBtn.addEventListener('click', () => {
      gpayBtn.classList.add('active');
      cardBtn.classList.remove('active');
    });

    // Auto format card number
    const cardNumber = document.getElementById('cardNumber');

    cardNumber.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');

      let formatted = value.match(/.{1,4}/g)?.join(' ')  value;
      e.target.value = formatted;
    });

    // Expiry date formatting
    const expiry = document.getElementById('expiry');

    expiry.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');

      if (value.length >= 3) {
        value = value.substring(0,2) + ' / ' + value.substring(2,4);
      }

      e.target.value = value;
    });

    // Form submission
    document.getElementById('paymentForm').addEventListener('submit', (e) => {
      e.preventDefault();

      const number = cardNumber.value.trim();
      const cvv = document.getElementById('cvv').value.trim();
      const expiryDate = expiry.value.trim();

      if (!number  !cvv || !expiryDate) {
        alert('Please complete all required fields.');
        return;
      }

      alert('Application submitted successfully!');
    });