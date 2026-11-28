const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const year = document.querySelector('#current-year');

if (year) {
    year.textContent = new Date().getFullYear();
}

if (menuToggle && navigation) {
    const setMenuExpanded = (expanded) => {
        menuToggle.setAttribute('aria-expanded', String(expanded));
        navigation.classList.toggle('is-open', expanded);
        menuToggle.querySelector('.sr-only').textContent = expanded ? 'Close navigation menu' : 'Open navigation menu';
    };

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenuExpanded(!isExpanded);
    });

    navigation.addEventListener('click', (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            setMenuExpanded(false);
        }
    });
}

document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    const modalId = trigger.getAttribute('data-modal-open');
    const modal = modalId ? document.getElementById(modalId) : null;

    if (!(modal instanceof HTMLDialogElement)) {
        throw new Error(`Missing legal modal: ${modalId}`);
    }

    trigger.addEventListener('click', () => modal.showModal());
});

document.querySelectorAll('.legal-modal').forEach((modal) => {
    modal.querySelectorAll('[data-modal-close]').forEach((button) => {
        button.addEventListener('click', () => modal.close());
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
});
