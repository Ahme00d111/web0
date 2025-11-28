// Sidebar toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebarClose = document.getElementById('sidebar-close');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    // Function to open sidebar
    function openSidebar() {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Function to close sidebar
    function closeSidebar() {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Toggle sidebar on button click
    sidebarToggle.addEventListener('click', openSidebar);

    // Close sidebar on close button click
    sidebarClose.addEventListener('click', closeSidebar);

    // Close sidebar on overlay click
    sidebarOverlay.addEventListener('click', closeSidebar);

    // Close sidebar on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });

    // Form validation and submission
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const gradeSelect = document.getElementById('grade');
        const specializationSelect = document.getElementById('specialization');
        const courseTypeRadios = document.querySelectorAll('input[name="course-type"]');
        const locationGroup = document.getElementById('location-group');
        const locationSelect = document.getElementById('location');
        const paymentSelect = document.getElementById('payment');
        const submitBtn = document.getElementById('submit-btn');
        const confirmation = document.getElementById('confirmation');

        // Error elements
        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const phoneError = document.getElementById('phone-error');
        const gradeError = document.getElementById('grade-error');
        const specializationError = document.getElementById('specialization-error');

        // Toggle location field based on course type
        courseTypeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'offline') {
                    locationGroup.style.display = 'block';
                } else {
                    locationGroup.style.display = 'none';
                    locationSelect.value = '';
                }
            });
        });

        // Validation functions
        function validateName() {
            const name = nameInput.value.trim();
            if (name === '') {
                nameError.textContent = 'الاسم مطلوب';
                return false;
            } else if (name.length < 2) {
                nameError.textContent = 'الاسم يجب أن يكون على الأقل حرفين';
                return false;
            } else {
                nameError.textContent = '';
                return true;
            }
        }

        function validateEmail() {
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                emailError.textContent = 'البريد الإلكتروني مطلوب';
                return false;
            } else if (!emailRegex.test(email)) {
                emailError.textContent = 'البريد الإلكتروني غير صحيح';
                return false;
            } else {
                emailError.textContent = '';
                return true;
            }
        }

        function validatePhone() {
            const phone = phoneInput.value.trim();
            const phoneRegex = /^(\+966|0)?[5][0-9]{8}$/; // Saudi phone number regex
            if (phone === '') {
                phoneError.textContent = 'رقم الهاتف مطلوب';
                return false;
            } else if (!phoneRegex.test(phone)) {
                phoneError.textContent = 'رقم الهاتف غير صحيح (يجب أن يبدأ بـ 05 أو +9665)';
                return false;
            } else {
                phoneError.textContent = '';
                return true;
            }
        }

        function validateGrade() {
            const grade = gradeSelect.value;
            if (grade === '') {
                gradeError.textContent = 'الفرقة مطلوبة';
                return false;
            } else {
                gradeError.textContent = '';
                return true;
            }
        }

        function validateLocation() {
            const courseType = document.querySelector('input[name="course-type"]:checked').value;
            if (courseType === 'offline' && locationSelect.value === '') {
                alert('يرجى اختيار الموقع للدورة الحضورية');
                return false;
            }
            return true;
        }

        function validatePayment() {
            if (paymentSelect.value === '') {
                alert('يرجى اختيار طريقة الدفع');
                return false;
            }
            return true;
        }

        // Real-time validation
        nameInput.addEventListener('input', validateName);
        emailInput.addEventListener('input', validateEmail);
        phoneInput.addEventListener('input', validatePhone);
        gradeSelect.addEventListener('change', validateGrade);
        specializationSelect.addEventListener('change', validateSpecialization);

        // Form submission
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isPhoneValid = validatePhone();
            const isGradeValid = validateGrade();
            const isSpecializationValid = validateSpecialization();
            const isLocationValid = validateLocation();
            const isPaymentValid = validatePayment();

            if (isNameValid && isEmailValid && isPhoneValid && isGradeValid && isSpecializationValid && isLocationValid && isPaymentValid) {
                // Simulate form submission
                submitBtn.disabled = true;
                submitBtn.textContent = 'جاري التسجيل...';

                setTimeout(() => {
                    registrationForm.style.display = 'none';
                    confirmation.style.display = 'block';

                    // Show feedback section after a short delay
                    setTimeout(() => {
                        document.getElementById('feedback-section').style.display = 'block';
                    }, 1000);
                }, 2000);
            }
        });

        // Feedback submission
        const submitFeedbackBtn = document.getElementById('submit-feedback');
        const feedbackConfirmation = document.getElementById('feedback-confirmation');
        const feedbackSection = document.getElementById('feedback-section');

        if (submitFeedbackBtn) {
            submitFeedbackBtn.addEventListener('click', function() {
                const rating = document.querySelector('input[name="rating"]:checked');
                const review = document.getElementById('review').value.trim();

                if (!rating) {
                    alert('يرجى اختيار تقييم');
                    return;
                }

                // Simulate feedback submission
                submitFeedbackBtn.disabled = true;
                submitFeedbackBtn.textContent = 'جاري الإرسال...';

                setTimeout(() => {
                    feedbackSection.style.display = 'none';
                    feedbackConfirmation.style.display = 'block';
                }, 1000);
            });
        }

        // Adjust satisfaction rate button
        const adjustSatisfactionBtn = document.getElementById('adjust-satisfaction');
        const satisfactionRateSpan = document.getElementById('satisfaction-rate');
        const progressBar = document.getElementById('progress-bar');
        const studentCountSpan = document.getElementById('student-count');

        if (adjustSatisfactionBtn) {
            adjustSatisfactionBtn.addEventListener('click', function() {
                // Get the latest rating from feedback
                const latestRating = document.querySelector('input[name="rating"]:checked');
                if (latestRating) {
                    const ratingValue = parseInt(latestRating.value);
                    // Convert 5-star rating to percentage (1=20%, 2=40%, 3=60%, 4=80%, 5=100%)
                    const newPercentage = ratingValue * 20;

                    // Update the display
                    satisfactionRateSpan.textContent = newPercentage;
                    progressBar.style.width = newPercentage + '%';

                    // Increase student count
                    const currentCount = parseInt(studentCountSpan.textContent);
                    const newCount = currentCount + 1;
                    studentCountSpan.textContent = newCount;

                    alert('تم تحديث معدل الرضا إلى ' + newPercentage + '% وتم زيادة عدد الطلاب إلى ' + newCount);
                } else {
                    alert('لا يوجد تقييم جديد للتحديث');
                }
            });
        }
    }
});
