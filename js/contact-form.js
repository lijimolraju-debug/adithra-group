/* =========================================================
   ADITHRA GROUP — Contact Form
   Static-compatible submission via Web3Forms (default) or Formspree.
   Configure your endpoint / access key in the HTML form:
     - Web3Forms: <input type="hidden" name="access_key" value="YOUR_KEY">
       (form action= "https://api.web3forms.com/submit")
     - Formspree: form action="https://formspree.io/f/YOUR_FORM_ID"
   No secrets in this JS file; endpoint & key live in the form HTML.
   ========================================================= */
(function () {
    'use strict';

    const form = document.querySelector('form.contact-form');
    if (!form) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const messageEl = form.querySelector('.form-message');

    const setMessage = (text, type) => {
        if (!messageEl) return;
        messageEl.textContent = text;
        messageEl.classList.remove('is-success', 'is-error');
        if (type) messageEl.classList.add('is-' + type);
    };

    const showFieldError = (field, msg) => {
        const wrap = field.closest('.form-field');
        if (!wrap) return;
        wrap.classList.add('has-error');
        const err = wrap.querySelector('.field-error');
        if (err) err.textContent = msg || '';
        field.setAttribute('aria-invalid', 'true');
    };

    const clearFieldError = (field) => {
        const wrap = field.closest('.form-field');
        if (!wrap) return;
        wrap.classList.remove('has-error');
        const err = wrap.querySelector('.field-error');
        if (err) err.textContent = '';
        field.removeAttribute('aria-invalid');
    };

    // Clear errors as user types
    form.querySelectorAll('input, textarea, select').forEach((el) => {
        el.addEventListener('input', () => clearFieldError(el));
        el.addEventListener('change', () => clearFieldError(el));
    });

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validate = () => {
        let ok = true;
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach((field) => {
            const value = (field.value || '').trim();
            if (!value) {
                showFieldError(field, 'This field is required.');
                ok = false;
                return;
            }
            if (field.type === 'email' && !emailRe.test(value)) {
                showFieldError(field, 'Please enter a valid email address.');
                ok = false;
                return;
            }
            clearFieldError(field);
        });
        return ok;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        setMessage('', null);

        if (!validate()) {
            const first = form.querySelector('.has-error input, .has-error textarea, .has-error select');
            if (first) first.focus();
            return;
        }

        const endpoint = form.getAttribute('action');
        const accessKey = form.querySelector('input[name="access_key"]');
        const keyValue = accessKey ? accessKey.value : '';
        const unconfigured =
            !endpoint ||
            endpoint === '#' ||
            endpoint.includes('YOUR_') ||
            (accessKey && (keyValue.includes('YOUR_') || !keyValue));
        if (unconfigured) {
            setMessage(
                'Enquiry form is not configured yet. Please contact us directly by email.',
                'error'
            );
            return;
        }

        // Loading state
        if (submitBtn) {
            submitBtn.classList.add('is-loading');
            submitBtn.disabled = true;
        }

        try {
            const formData = new FormData(form);
            // Use the visitor's subject (or chosen service) as the email subject line
            const topic = (formData.get('subject_line') || formData.get('service') || '').trim();
            if (topic) formData.set('subject', 'Website enquiry: ' + topic);

            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            let ok = response.ok;

            // Web3Forms returns JSON with `success` field
            try {
                const data = await response.clone().json();
                if (typeof data.success === 'boolean') ok = data.success;
            } catch (_) { /* Formspree may return HTML */ }

            if (ok) {
                setMessage(
                    'Thank you for contacting Adithra Group. Your enquiry has been received. Our team will get back to you shortly.',
                    'success'
                );
                form.reset();
            } else {
                setMessage(
                    "We couldn't send your enquiry. Please try again or contact us directly by email.",
                    'error'
                );
            }
        } catch (err) {
            setMessage(
                "We couldn't send your enquiry. Please check your connection and try again, or contact us directly by email.",
                'error'
            );
        } finally {
            if (submitBtn) {
                submitBtn.classList.remove('is-loading');
                submitBtn.disabled = false;
            }
        }
    });
})();
