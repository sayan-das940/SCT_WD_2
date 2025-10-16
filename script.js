class Stopwatch {
    constructor() {
        this.startTime = 0;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.isRunning = false;
        this.lapCount = 0;
        
        // DOM elements
        this.timeDisplay = document.getElementById('time');
        this.millisecondsDisplay = document.getElementById('milliseconds');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.lapBtn = document.getElementById('lapBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.lapsList = document.getElementById('lapsList');
        this.emptyState = document.getElementById('emptyState');
        this.lapCountDisplay = document.getElementById('lapCount');
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.lapBtn.addEventListener('click', () => this.recordLap());
        this.resetBtn.addEventListener('click', () => this.reset());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.isRunning ? this.pause() : this.start();
            } else if (e.code === 'KeyL' && this.isRunning) {
                this.recordLap();
            } else if (e.code === 'KeyR') {
                this.reset();
            }
        });
    }
    
    formatTime(time) {
        return time.toString().padStart(2, '0');
    }
    
    updateDisplay() {
        const currentTime = Date.now();
        this.elapsedTime = currentTime - this.startTime;
        
        // Calculate time components
        const hours = Math.floor(this.elapsedTime / (1000 * 60 * 60));
        const minutes = Math.floor((this.elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((this.elapsedTime % (1000 * 60)) / 1000);
        const milliseconds = Math.floor((this.elapsedTime % 1000) / 10);
        
        // Update display
        this.timeDisplay.textContent = 
            `${this.formatTime(hours)}:${this.formatTime(minutes)}:${this.formatTime(seconds)}`;
        this.millisecondsDisplay.textContent = `.${this.formatTime(milliseconds)}`;
        
        // Add subtle animation to timer when running
        if (this.isRunning) {
            this.timeDisplay.style.transform = 'scale(1.02)';
            setTimeout(() => {
                this.timeDisplay.style.transform = 'scale(1)';
            }, 100);
        }
    }
    
    start() {
        if (!this.isRunning) {
            this.startTime = Date.now() - this.elapsedTime;
            this.timerInterval = setInterval(() => this.updateDisplay(), 10);
            this.isRunning = true;
            
            this.updateButtonStates();
            this.addTimerGlow();
        }
    }
    
    pause() {
        if (this.isRunning) {
            clearInterval(this.timerInterval);
            this.isRunning = false;
            this.updateButtonStates();
            this.removeTimerGlow();
        }
    }
    
    reset() {
        this.pause();
        this.elapsedTime = 0;
        this.lapCount = 0;
        
        // Reset display
        this.timeDisplay.textContent = '00:00:00';
        this.millisecondsDisplay.textContent = '.00';
        this.lapCountDisplay.textContent = '0';
        
        // Clear laps
        this.lapsList.innerHTML = '';
        this.emptyState.style.display = 'block';
        this.lapsList.style.display = 'none';
        
        this.updateButtonStates();
        this.removeTimerGlow();
    }
    
    recordLap() {
        if (this.isRunning) {
            this.lapCount++;
            this.lapCountDisplay.textContent = this.lapCount;
            
            // Hide empty state if it's the first lap
            if (this.lapCount === 1) {
                this.emptyState.style.display = 'none';
                this.lapsList.style.display = 'block';
            }
            
            const lapTime = Date.now() - this.startTime;
            const lapItem = this.createLapElement(lapTime);
            
            // Add lap to the top of the list
            this.lapsList.insertBefore(lapItem, this.lapsList.firstChild);
            
            // Add divider if not the first lap
            if (this.lapCount > 1) {
                const divider = document.createElement('div');
                divider.className = 'lap-divider';
                this.lapsList.insertBefore(divider, this.lapsList.firstChild);
            }
            
            // Highlight the latest lap
            this.highlightLatestLap();
        }
    }
    
    createLapElement(lapTime) {
        const lapItem = document.createElement('li');
        lapItem.className = 'lap-item';
        
        // Calculate lap time
        const hours = Math.floor(lapTime / (1000 * 60 * 60));
        const minutes = Math.floor((lapTime % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((lapTime % (1000 * 60)) / 1000);
        const milliseconds = Math.floor((lapTime % 1000) / 10);
        
        const lapTimeFormatted = 
            `${this.formatTime(hours)}:${this.formatTime(minutes)}:${this.formatTime(seconds)}.${this.formatTime(milliseconds)}`;
        
        lapItem.innerHTML = `
            <span class="lap-number">Lap ${this.lapCount}</span>
            <span class="lap-time">${lapTimeFormatted}</span>
        `;
        
        return lapItem;
    }
    
    highlightLatestLap() {
        // Remove highlight from all laps
        const allLaps = this.lapsList.querySelectorAll('.lap-item');
        allLaps.forEach(lap => {
            lap.style.background = 'rgba(255, 255, 255, 0.1)';
        });
        
        // Highlight the latest lap
        const latestLap = this.lapsList.querySelector('.lap-item');
        if (latestLap) {
            latestLap.style.background = 'rgba(255, 204, 0, 0.2)';
        }
    }
    
    updateButtonStates() {
        this.startBtn.disabled = this.isRunning;
        this.pauseBtn.disabled = !this.isRunning;
        this.lapBtn.disabled = !this.isRunning;
    }
    
    addTimerGlow() {
        this.timeDisplay.style.textShadow = '0 0 15px rgba(255, 255, 255, 0.7)';
        this.millisecondsDisplay.style.textShadow = '0 0 10px rgba(255, 204, 0, 0.7)';
    }
    
    removeTimerGlow() {
        this.timeDisplay.style.textShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
        this.millisecondsDisplay.style.textShadow = 'none';
    }
}

// Initialize the stopwatch when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Stopwatch();
});