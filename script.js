// Get the last digit from the number plate
function getLastDigit(numberPlate) {
    // Remove all non-digit characters and get the last digit
    const digits = numberPlate.replace(/\D/g, '');
    if (digits.length === 0) return null;
    return parseInt(digits[digits.length - 1]);
}

// Check if a number is even
function isEven(num) {
    return num % 2 === 0;
}

// Get today's date info
function getTodayInfo() {
    const today = new Date();
    return {
        date: today.getDate(),
        dayName: today.toLocaleDateString('en-US', { weekday: 'short' }),
        month: today.toLocaleDateString('en-US', { month: 'short' }),
        fullDate: today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    };
}

// Generate next 14 days calendar
function generateCalendar(isUserEven) {
    const calendarGrid = document.getElementById('calendar-grid');
    calendarGrid.innerHTML = '';
    
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        const dayNumber = date.getDate();
        const isDateEven = isEven(dayNumber);
        const isToday = i === 0;
        
        // Only show dates that match user's rule
        if (isDateEven === isUserEven) {
            const dateCard = document.createElement('div');
            dateCard.className = `calendar-date ${isDateEven ? 'even' : 'odd'} ${isToday ? 'today' : ''}`;
            
            dateCard.innerHTML = `
                <span class="day-name">${date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span class="day-number">${dayNumber}</span>
                <span class="month">${date.toLocaleDateString('en-US', { month: 'short' })}</span>
            `;
            
            calendarGrid.appendChild(dateCard);
        }
    }
}

// Main function to check fuel eligibility
function checkFuelEligibility() {
    const numberPlateInput = document.getElementById('numberplate');
    const numberPlate = numberPlateInput.value.trim();
    
    if (!numberPlate) {
        alert('Please enter your vehicle number plate');
        return;
    }
    
    const lastDigit = getLastDigit(numberPlate);
    
    if (lastDigit === null) {
        alert('Please enter a valid number plate with at least one digit');
        return;
    }
    
    const isUserEven = isEven(lastDigit);
    const todayInfo = getTodayInfo();
    const isTodayEven = isEven(todayInfo.date);
    const canFuelToday = isUserEven === isTodayEven;
    
    // Show result section
    const resultSection = document.getElementById('result-section');
    resultSection.classList.remove('hidden');
    
    // Update status indicator
    const statusIndicator = document.getElementById('status-indicator');
    const statusIcon = document.getElementById('status-icon');
    const statusText = document.getElementById('status-text');
    
    statusIndicator.className = `status-indicator ${canFuelToday ? 'can-fuel' : 'cannot-fuel'}`;
    statusIcon.textContent = canFuelToday ? '✓' : '✗';
    statusText.textContent = canFuelToday ? 'Can Get Fuel Today' : 'Cannot Get Fuel Today';
    
    // Update plate display
    document.getElementById('plate-display').textContent = numberPlate.toUpperCase();
    
    // Update rule text
    const ruleText = document.getElementById('rule-text');
    ruleText.className = `rule-text ${isUserEven ? 'even' : 'odd'}`;
    ruleText.textContent = isUserEven ? 'Even Days (0, 2, 4, 6, 8)' : 'Odd Days (1, 3, 5, 7, 9)';
    
    // Update today's date
    document.getElementById('today-date').textContent = todayInfo.fullDate;
    
    // Generate calendar
    generateCalendar(isUserEven);
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', function() {
    const numberPlateInput = document.getElementById('numberplate');
    numberPlateInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            checkFuelEligibility();
        }
    });
});
