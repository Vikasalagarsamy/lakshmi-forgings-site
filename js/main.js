// Static site with no backend — form submits via mailto:, which requires the
// visitor's browser to have a mail client configured. Known limitation, not a bug.
(function () {
  var form = document.querySelector('form.rfq');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.querySelector('#name').value.trim();
    var company = form.querySelector('#company').value.trim();
    var phone = form.querySelector('#phone').value.trim();
    var email = form.querySelector('#email').value.trim();
    var component = form.querySelector('#component').value.trim();
    var message = form.querySelector('#message').value.trim();

    var subject = 'RFQ from ' + (company || name || 'website enquiry');
    var bodyLines = [
      name && 'Name: ' + name,
      company && 'Company: ' + company,
      phone && 'Phone: ' + phone,
      email && 'Email: ' + email,
      component && 'Component / quantity: ' + component,
      '',
      message
    ].filter(function (line) { return line !== false; });
    var mailto = 'mailto:sharathlakshmiforgings@gmail.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(bodyLines.join('\n'));
    window.location.href = mailto;
  });
})();
