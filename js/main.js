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
      'Name: ' + name,
      'Company: ' + company,
      'Phone: ' + phone,
      'Email: ' + email,
      'Component / quantity: ' + component,
      '',
      message
    ];
    var mailto = 'mailto:sharathlakshmiforgings@gmail.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(bodyLines.join('\n'));
    window.location.href = mailto;
  });
})();
