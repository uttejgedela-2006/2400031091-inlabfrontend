import React, { useState } from 'react';

function EmailPasswordForm() {
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [password, setPassword] = useState('');

  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordIsValid = password.length >= 6;
  const formIsValid = emailIsValid && passwordIsValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formIsValid) return;
    alert(`Submitted email: ${email} and password: ${password}`);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label>Email:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setEmailTouched(true)}
          required
        />
        {!emailIsValid && emailTouched && (
          <div style={{ color: 'red' }}>Please enter a valid email address.</div>
        )}
      </div>

      <div>
        <label>Password:</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {!passwordIsValid && password.length > 0 && (
          <div style={{ color: 'red' }}>Password must be at least 6 characters.</div>
        )}
      </div>

      <button type="submit" disabled={!formIsValid}>
        Submit
      </button>
    </form>
  );
}

export default EmailPasswordForm;
