/**
 * JUSTICEFIRST LEGAL ADVOCATES & LAW FIRM
 * Free Confidential Consultation & Case Evaluation Wizard
 */

document.addEventListener('DOMContentLoaded', () => {
  initConsultationWizard();
  initQuickForms();
});

/* -------------------------------------------------------------------
   1. Multi-Step Consultation Wizard
   ------------------------------------------------------------------- */
function initConsultationWizard() {
  const wizardForm = document.getElementById('consultationWizardForm');
  if (!wizardForm) return;

  const steps = wizardForm.querySelectorAll('.wizard-step');
  const stepIndicators = document.querySelectorAll('.step-indicator-item');
  const progressBar = document.getElementById('wizardProgressBar');
  const nextBtns = wizardForm.querySelectorAll('[data-wizard-next]');
  const prevBtns = wizardForm.querySelectorAll('[data-wizard-prev]');
  const successModal = document.getElementById('consultationSuccessModal');

  let currentStepIndex = 0;

  function updateWizardView() {
    steps.forEach((step, idx) => {
      if (idx === currentStepIndex) {
        step.classList.add('active');
        step.style.display = 'block';
      } else {
        step.classList.remove('active');
        step.style.display = 'none';
      }
    });

    stepIndicators.forEach((indicator, idx) => {
      if (idx === currentStepIndex) {
        indicator.classList.add('active');
        indicator.classList.remove('completed');
      } else if (idx < currentStepIndex) {
        indicator.classList.remove('active');
        indicator.classList.add('completed');
      } else {
        indicator.classList.remove('active', 'completed');
      }
    });

    if (progressBar) {
      const percent = ((currentStepIndex + 1) / steps.length) * 100;
      progressBar.style.width = `${percent}%`;
    }

    // Scroll to top of wizard on mobile
    const wizardContainer = document.getElementById('consultationWizardCard');
    if (wizardContainer && window.innerWidth < 768) {
      wizardContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function validateCurrentStep() {
    const activeStep = steps[currentStepIndex];
    const requiredInputs = activeStep.querySelectorAll('[required]');
    let isValid = true;

    requiredInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add('input-error');
        input.style.borderColor = '#EF4444';
      } else {
        input.classList.remove('input-error');
        input.style.borderColor = '';
      }
    });

    // Email validation if present
    const emailInput = activeStep.querySelector('input[type="email"]');
    if (emailInput && emailInput.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value)) {
        isValid = false;
        emailInput.style.borderColor = '#EF4444';
        showToast('Please enter a valid email address.', 'warning');
        return false;
      }
    }

    // Phone validation if present
    const phoneInput = activeStep.querySelector('input[type="tel"]');
    if (phoneInput && phoneInput.value && phoneInput.value.length < 7) {
      isValid = false;
      phoneInput.style.borderColor = '#EF4444';
      showToast('Please enter a valid contact phone number.', 'warning');
      return false;
    }

    if (!isValid) {
      showToast('Please complete all required fields in this step.', 'warning');
    }

    return isValid;
  }

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateCurrentStep()) {
        if (currentStepIndex < steps.length - 1) {
          currentStepIndex++;
          updateWizardView();
        }
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentStepIndex > 0) {
        currentStepIndex--;
        updateWizardView();
      }
    });
  });

  // Wizard Final Submission
  wizardForm.addEventListener('submit', e => {
    e.preventDefault();

    if (!validateCurrentStep()) return;

    const submitBtn = wizardForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Encrypting & Submitting...`;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      const refCode = 'JF-' + Math.floor(100000 + Math.random() * 900000);
      const nameInput = document.getElementById('consultFullName');
      const clientName = nameInput ? nameInput.value : 'Valued Client';

      const refEl = document.getElementById('confirmationRefCode');
      const nameEl = document.getElementById('confirmationClientName');

      if (refEl) refEl.textContent = refCode;
      if (nameEl) nameEl.textContent = clientName;

      // Open confirmation modal
      if (typeof openModal === 'function') {
        openModal('consultationSuccessModal');
      } else {
        const modal = document.getElementById('consultationSuccessModal');
        if (modal) modal.classList.add('active');
      }

      showToast('Confidential case evaluation submitted successfully!', 'success');
      wizardForm.reset();
      currentStepIndex = 0;
      updateWizardView();
    }, 1200);
  });

  // Time slot selector buttons
  const timeSlotBtns = document.querySelectorAll('.time-slot-btn');
  timeSlotBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      timeSlotBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const hiddenInput = document.getElementById('selectedTimeSlot');
      if (hiddenInput) hiddenInput.value = btn.getAttribute('data-slot');
    });
  });

  // File upload simulation
  const fileInput = document.getElementById('caseDocsUpload');
  const fileLabel = document.getElementById('caseDocsLabel');
  if (fileInput && fileLabel) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        fileLabel.innerHTML = `<i class="fas fa-file-check" style="color: var(--success);"></i> <strong>${fileInput.files.length} document(s) attached</strong> (Encrypted 256-bit)`;
      }
    });
  }

  // Initialize first view
  updateWizardView();
}

/* -------------------------------------------------------------------
   2. Mini Quick Consultation Forms (Homepage / Sidebars)
   ------------------------------------------------------------------- */
function initQuickForms() {
  const quickForms = document.querySelectorAll('.quick-consult-form');

  quickForms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.querySelector('[name="quick_name"]')?.value || 'Client';
      const phone = form.querySelector('[name="quick_phone"]')?.value || '';
      const practice = form.querySelector('[name="quick_practice"]')?.value || 'General Legal';

      if (!phone) {
        showToast('Please provide your phone number for callback.', 'warning');
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Submitting...`;
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        form.reset();
        showToast(`Thank you, ${name}! An advocate specializing in ${practice} will call you within 15 minutes.`, 'success');
      }, 1000);
    });
  });
}
