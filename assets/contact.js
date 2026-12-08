// The contact email on the legal pages: never written out in the page source (so address-harvesting bots find
// nothing), decoded only when a visitor taps the button. Same approach as the home page.
(function () {
  var encoded = 'bW9jLmtvb2x0dW9AZWlubmF2b2lnbg==';
  document.querySelectorAll('[data-reveal-email]').forEach(function (button) {
    button.addEventListener('click', function () {
      var email = atob(encoded).split('').reverse().join('');
      var subject = button.getAttribute('data-subject') || '';
      var link = document.createElement('a');
      link.href = 'mailto:' + email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
      link.textContent = email;
      button.replaceWith(link);
    });
  });
})();
