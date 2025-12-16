document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    const loginForm = document.getElementById('loginForm');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const submitBtn = document.getElementById('submitBtn');
    const toast = document.getElementById('toast');

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Toggle icon
        if (type === 'text') {
            eyeIcon.setAttribute('data-lucide', 'eye-off');
        } else {
            eyeIcon.setAttribute('data-lucide', 'eye');
        }
        lucide.createIcons();
    });

    // Form Submission
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Reset errors
        document.getElementById('emailError').textContent = '';
        document.getElementById('passwordError').textContent = '';

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Simple Validation
        let isValid = true;
        if (!email || !email.includes('@')) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address';
            isValid = false;
        }
        if (!password || password.length < 6) {
            document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
            isValid = false;
        }

        if (!isValid) return;

        // Loading State
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API Call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Success
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        showToast();
        console.log('Login data:', { email, password });
    });

    function showToast() {
        toast.className = "toast show";
        setTimeout(function(){ 
            toast.className = toast.className.replace("show", ""); 
        }, 3000);
    }
});
