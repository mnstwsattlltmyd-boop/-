document.addEventListener('DOMContentLoaded', () => {
    const screens = {
        splash: document.getElementById('splash-screen'),
        auth: document.getElementById('auth-screen'),
        otp: document.getElementById('otp-screen'),
        profile: document.getElementById('profile-screen'),
        robot: document.getElementById('robot-screen'),
        main: document.getElementById('main-screen')
    };

    // متغيرات لتخزين البيانات الطبية
    let vitalsData = {
        heartRates: [],
        temperatures: [],
        oxygenLevels: []
    };

    function showScreen(screenId) {
        Object.values(screens).forEach(screen => screen.classList.remove('active'));
        screens[screenId].classList.add('active');
    }

    // 1. Splash Screen Transition
    setTimeout(() => {
        showScreen('auth');
    }, 3000);

    // 2. Auth Tabs Toggle
    const loginTab = document.getElementById('login-tab');
    const signupTab = document.getElementById('signup-tab');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    });

    signupTab.addEventListener('click', () => {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // 3. Form Submissions
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showScreen('otp');
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showScreen('otp');
    });

    // 4. OTP Verification with Auto-focus
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });

    document.getElementById('verify-otp-btn').addEventListener('click', () => {
        showScreen('profile');
    });

    // 5. Profile Save
    document.getElementById('save-profile-btn').addEventListener('click', () => {
        showScreen('robot');
    });

    // 6. Robot Connection Simulation
    const connectBtn = document.getElementById('connect-robot-btn');
    const statusBox = document.getElementById('connection-status');

    connectBtn.addEventListener('click', () => {
        connectBtn.disabled = true;
        statusBox.innerText = "جاري الاتصال بالروبوت...";
        statusBox.style.color = "var(--medical-blue)";
        
        setTimeout(() => {
            statusBox.innerText = "تم الاتصال بنجاح!";
            statusBox.style.color = "var(--medical-green)";
            
            setTimeout(() => {
                showScreen('main');
                startVitalsSimulation();
            }, 1500);
        }, 2000);
    });

    // 7. Vitals Simulation with Report Updates
    function startVitalsSimulation() {
        const heartRateEl = document.getElementById('heart-rate');
        const tempEl = document.getElementById('temp');
        const oxygenEl = document.getElementById('oxygen');

        // Report elements
        const avgHeartRateEl = document.getElementById('avg-heart-rate');
        const maxTempEl = document.getElementById('max-temp');
        const minTempEl = document.getElementById('min-temp');
        const avgOxygenEl = document.getElementById('avg-oxygen');

        function updateVitals() {
            // Generate realistic vital signs
            const heartRate = Math.floor(Math.random() * (90 - 60 + 1)) + 60;
            const temp = (Math.random() * (37.5 - 36.5) + 36.5).toFixed(1);
            const oxygen = Math.floor(Math.random() * (100 - 95 + 1)) + 95;

            // Update display
            heartRateEl.innerText = heartRate;
            tempEl.innerText = temp;
            oxygenEl.innerText = oxygen;

            // Store data for report
            vitalsData.heartRates.push(heartRate);
            vitalsData.temperatures.push(parseFloat(temp));
            vitalsData.oxygenLevels.push(oxygen);

            // Keep only last 20 readings
            if (vitalsData.heartRates.length > 20) {
                vitalsData.heartRates.shift();
                vitalsData.temperatures.shift();
                vitalsData.oxygenLevels.shift();
            }

            // Update report
            updateReport();
        }

        function updateReport() {
            // Calculate averages
            const avgHeartRate = Math.round(
                vitalsData.heartRates.reduce((a, b) => a + b, 0) / vitalsData.heartRates.length
            );
            const maxTemp = Math.max(...vitalsData.temperatures).toFixed(1);
            const minTemp = Math.min(...vitalsData.temperatures).toFixed(1);
            const avgOxygen = Math.round(
                vitalsData.oxygenLevels.reduce((a, b) => a + b, 0) / vitalsData.oxygenLevels.length
            );

            // Update report display
            avgHeartRateEl.innerText = avgHeartRate + ' bpm';
            maxTempEl.innerText = maxTemp + ' °C';
            minTempEl.innerText = minTemp + ' °C';
            avgOxygenEl.innerText = avgOxygen + ' %';
        }

        // Initial update
        updateVitals();

        // Update every 3 seconds
        setInterval(updateVitals, 3000);
    }

    // Responsive adjustments
    function handleResize() {
        const container = document.getElementById('app-container');
        if (window.innerWidth > 768) {
            container.style.maxWidth = '450px';
        } else {
            container.style.maxWidth = '100%';
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize();
});
