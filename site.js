const menu = document.querySelector('.menu');
if (menu) {
  menu.addEventListener('click', () => {
    const open = document.querySelector('nav').classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
}
const form = document.querySelector('#enquiry');
if (form) {
  const recipient = 'ericsheng@srsvertex.com';
  const role = new URLSearchParams(location.search).get('role');
  if (role && Array.from(form.elements.role.options).some(o => o.value === role)) {
    form.elements.role.value = role;
  }
  const status = document.querySelector('#status');
  const fields = [
    ['role', 'Partnership type'],
    ['name', 'Full name'],
    ['company', 'Company'],
    ['territory', 'Country / territory'],
    ['email', 'Business email'],
    ['website', 'Company website'],
    ['message', 'Message']
  ];
  function enquiryText() {
    const values = new FormData(form);
    return [
      'SRS Vertex — partnership enquiry',
      '',
      ...fields.map(([key, label]) => label + ': ' + String(values.get(key) || '').trim())
    ].join('\r\n');
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const values = new FormData(form);
    const company = String(values.get('company') || '').replace(/[\r\n]+/g, ' ').trim();
    const subject = 'SRS Vertex partnership enquiry' + (company ? ' — ' + company : '');
    const emailUrl = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(enquiryText());
    status.textContent = 'Your email app should now open. Review the draft and press Send. If it does not open, download a copy of your enquiry.';
    window.location.href = emailUrl;
  });
  document.querySelector('#download-enquiry')?.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([enquiryText()], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'SRS-Vertex-enquiry.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Enquiry copy downloaded. No email has been sent.';
  });
}
