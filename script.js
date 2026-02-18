// ===== MOBILE NAV TOGGLE =====
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('open');
});

// Close mobile nav when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('open');
    });
});

// ===== TRIMESTER TABS =====
document.querySelectorAll('.tri-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tri-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tri-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('tri-' + tab.dataset.tri).classList.add('active');
    });
});

// ===== DIET TABS (Meal Planner) =====
document.querySelectorAll('.diet-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.diet-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.meal-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('diet-' + tab.dataset.diet).classList.add('active');
    });
});

// ===== NUTRIENT CARD EXPAND/COLLAPSE =====
document.querySelectorAll('.nutrient-card').forEach(card => {
    card.addEventListener('click', () => {
        const detail = card.querySelector('.nutrient-detail');
        const wasExpanded = card.classList.contains('expanded');

        // Collapse all cards first
        document.querySelectorAll('.nutrient-card').forEach(c => {
            c.classList.remove('expanded');
            const d = c.querySelector('.nutrient-detail');
            if (d) d.classList.add('hidden');
        });

        // Toggle clicked card
        if (!wasExpanded && detail) {
            card.classList.add('expanded');
            detail.classList.remove('hidden');
        }
    });
});

// ===== MYTH CARD FLIP =====
document.querySelectorAll('.myth-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.classList.toggle('flipped');
        }
    });
});

// ===== BMI / WEIGHT GAIN CALCULATOR =====
document.getElementById('calc-btn').addEventListener('click', () => {
    let heightCm = parseFloat(document.getElementById('calc-height-cm').value);
    let weightKg = parseFloat(document.getElementById('calc-weight-kg').value);

    // Convert from imperial if metric not provided
    if (!heightCm || isNaN(heightCm)) {
        const ft = parseFloat(document.getElementById('calc-height-ft').value) || 0;
        const inches = parseFloat(document.getElementById('calc-height-in').value) || 0;
        if (ft > 0) {
            heightCm = (ft * 12 + inches) * 2.54;
        }
    }

    if (!weightKg || isNaN(weightKg)) {
        const st = parseFloat(document.getElementById('calc-weight-st').value) || 0;
        const lb = parseFloat(document.getElementById('calc-weight-lb').value) || 0;
        if (st > 0) {
            weightKg = (st * 14 + lb) * 0.453592;
        }
    }

    if (!heightCm || !weightKg || heightCm < 100 || weightKg < 30) {
        alert('Please enter valid height and weight values.');
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const isTwins = document.getElementById('calc-twins').value === 'twins';

    let category, catColor, minGain, maxGain;

    if (isTwins) {
        if (bmi < 18.5) {
            category = 'Underweight'; catColor = var_blue(); minGain = 22.7; maxGain = 28.1;
        } else if (bmi < 25) {
            category = 'Healthy Weight'; catColor = var_green(); minGain = 16.8; maxGain = 24.5;
        } else if (bmi < 30) {
            category = 'Overweight'; catColor = var_orange(); minGain = 14.1; maxGain = 22.7;
        } else {
            category = 'Obese'; catColor = var_red(); minGain = 11.3; maxGain = 19.1;
        }
    } else {
        if (bmi < 18.5) {
            category = 'Underweight'; catColor = var_blue(); minGain = 12.5; maxGain = 18;
        } else if (bmi < 25) {
            category = 'Healthy Weight'; catColor = var_green(); minGain = 11.5; maxGain = 16;
        } else if (bmi < 30) {
            category = 'Overweight'; catColor = var_orange(); minGain = 7; maxGain = 11.5;
        } else {
            category = 'Obese'; catColor = var_red(); minGain = 5; maxGain = 9;
        }
    }

    // Display results
    const resultDiv = document.getElementById('calc-result');
    resultDiv.classList.remove('hidden');

    document.getElementById('result-bmi-val').textContent = bmi.toFixed(1);

    const catEl = document.getElementById('result-bmi-cat');
    catEl.textContent = category;
    catEl.style.background = catColor;

    document.getElementById('result-gain-val').textContent =
        minGain.toFixed(1) + ' – ' + maxGain.toFixed(1) + ' kg (' +
        kgToStLb(minGain) + ' – ' + kgToStLb(maxGain) + ')';

    document.getElementById('bar-min').textContent = minGain.toFixed(1) + ' kg';
    document.getElementById('bar-max').textContent = maxGain.toFixed(1) + ' kg';

    // Animate bar (visual representation, max 30kg range)
    const fillPercent = Math.min(((minGain + maxGain) / 2) / 30 * 100, 100);
    document.getElementById('result-bar-fill').style.width = fillPercent + '%';

    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function kgToStLb(kg) {
    const totalLb = kg * 2.20462;
    const st = Math.floor(totalLb / 14);
    const lb = Math.round(totalLb % 14);
    return st + 'st ' + lb + 'lb';
}

function var_blue() { return '#2196F3'; }
function var_green() { return '#4CAF50'; }
function var_orange() { return '#FF9800'; }
function var_red() { return '#F44336'; }

// ===== SMOOTH SCROLL FOR NAV =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.getElementById('main-nav').offsetHeight;
            const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
    });
});

// ===== NAV BACKGROUND ON SCROLL =====
window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)';
    } else {
        nav.style.boxShadow = '0 2px 4px rgba(0,0,0,0.08)';
    }
});
