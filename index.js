const newsletterCtaContainer = document.querySelector('main:has(.newsletter-cta)');
const successMsgContainer = document.querySelector('main:has(.success-message)');
const formEl = document.querySelector('.newsletter-cta form');
const formSubmitBtn = document.querySelector('.newsletter-cta form > .button');
const formEmailInput = document.querySelector('#email');
const successDismissBtn = document.querySelector('.success-message .button');
const successMessageSpan = document.querySelector('.success-message span');

function valid(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

formEmailInput.addEventListener('focus', () => {
    formEmailInput.setCustomValidity('');
})

formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(formEl, formSubmitBtn)
    const email = formData.get('email');

    if(valid(email)) {
        successMessageSpan.textContent = email;
        newsletterCtaContainer.classList.add('hide');
        successMsgContainer.classList.remove('hide');
    } else {
        formEmailInput.setCustomValidity('Valid email required');
    }
})

successDismissBtn.addEventListener('click', () => {
    newsletterCtaContainer.classList.remove('hide');
    successMsgContainer.classList.add('hide');
})