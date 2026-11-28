/* MODULE: Login (owner: to be decided at team meeting)
   The first screen: sign in with the university account before anything else.
   Prototype only: no real authentication. The password is never stored or sent anywhere;
   any well-formed university email and a non-empty password let you in as the sample student. */
CH.modules.login = (function () {
  const { esc } = CH.ui;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function render(el, done) {
    el.innerHTML =
      '<div class="login-card">' +
        '<div class="login-brand"><span class="logo big" aria-hidden="true">UE</span><div><b>UE Campus Hub</b><span>Your classes, exams and campus in one place</span></div></div>' +
        '<h1 tabindex="-1">Sign in</h1>' +
        '<p class="muted">Use your university account.</p>' +
        '<button class="btn dark full sso" type="button" id="ssoBtn"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" fill="#f25022" stroke="none"/><rect x="13" y="3" width="8" height="8" fill="#7fba00" stroke="none"/><rect x="3" y="13" width="8" height="8" fill="#00a4ef" stroke="none"/><rect x="13" y="13" width="8" height="8" fill="#ffb900" stroke="none"/></svg>Continue with Microsoft</button>' +
        '<div class="or"><span>or sign in with email</span></div>' +
        '<form id="loginForm" novalidate>' +
          '<label class="f">University email<input class="in" id="lEmail" type="email" autocomplete="username" placeholder="name@ue-germany.de" aria-describedby="lErr"></label>' +
          '<label class="f">Password<span class="pw"><input class="in" id="lPass" type="password" autocomplete="current-password" aria-describedby="lErr"><button type="button" class="pwtoggle" id="pwToggle" aria-label="Show password">Show</button></span></label>' +
          '<div class="spread" style="margin:-4px 0 14px"><label class="check"><input type="checkbox" id="lKeep" checked> Keep me signed in</label><button type="button" class="linkbtn" id="forgot">Forgot password?</button></div>' +
          '<p class="err" id="lErr" role="alert"></p>' +
          '<button class="btn brand full" type="submit">Sign in</button>' +
        '</form>' +
        '<p class="small muted" id="forgotOut" role="status"></p>' +
        '<p class="sample-note">Student prototype by Team 2. Not an official University of Europe app. No real sign-in: any email and password work, and nothing you type is stored.</p>' +
      '</div>';

    const err = el.querySelector('#lErr');
    const email = el.querySelector('#lEmail');
    const pass = el.querySelector('#lPass');
    const finish = (via) => { pass.value = ''; CH.store.signIn(via); done(); };

    el.querySelector('#ssoBtn').addEventListener('click', () => finish('Microsoft'));
    el.querySelector('#pwToggle').addEventListener('click', (e) => {
      const show = pass.type === 'password'; pass.type = show ? 'text' : 'password';
      e.target.textContent = show ? 'Hide' : 'Show'; e.target.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
    el.querySelector('#forgot').addEventListener('click', () => {
      el.querySelector('#forgotOut').textContent = 'Reset your password with IT support: it@campushub.example, Mon to Fri 08:00 to 18:00 (sample contact).';
    });
    el.querySelector('#loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      email.removeAttribute('aria-invalid'); pass.removeAttribute('aria-invalid');
      if (!EMAIL.test(email.value.trim())) { err.textContent = 'Enter your university email, for example name@ue-germany.de.'; email.setAttribute('aria-invalid', 'true'); email.focus(); return; }
      if (!pass.value) { err.textContent = 'Enter your password.'; pass.setAttribute('aria-invalid', 'true'); pass.focus(); return; }
      err.textContent = '';
      finish('email');
    });
    const h1 = el.querySelector('h1'); if (h1) h1.focus({ preventScroll: true });
  }

  return { render };
})();
