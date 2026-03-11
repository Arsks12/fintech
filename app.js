// Application State
const state = {
    mainBalance: 1000.00,
    piggyBalance: 0.00,
    transactions: [],
    totalSpent: 0.00,
    totalSaved: 0.00
};

// DOM Elements
const elements = {
    mainBalance: document.getElementById('mainBalance'),
    piggyBalance: document.getElementById('piggyBalance'),
    amountInput: document.getElementById('amount'),
    descriptionInput: document.getElementById('description'),
    spendBtn: document.getElementById('spendBtn'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    transactionHistory: document.getElementById('transactionHistory'),
    transactionPreview: document.getElementById('transactionPreview'),
    previewSpent: document.getElementById('previewSpent'),
    previewRounded: document.getElementById('previewRounded'),
    previewSpareChange: document.getElementById('previewSpareChange'),
    totalTransactions: document.getElementById('totalTransactions'),
    totalSpent: document.getElementById('totalSpent'),
    totalSaved: document.getElementById('totalSaved'),
    avgRoundup: document.getElementById('avgRoundup')
};

// Utility Functions
function formatCurrency(amount) {
    return `$${amount.toFixed(2)}`;
}

function getRoundupOption() {
    const selected = document.querySelector('input[name="roundup"]:checked');
    return parseInt(selected.value);
}

function calculateRoundup(amount, roundTo) {
    if (amount <= 0) return 0;
    const remainder = amount % roundTo;
    if (remainder === 0) return 0;
    return roundTo - remainder;
}

function formatDateTime(date) {
    const options = {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

// Update UI
function updateBalances() {
    elements.mainBalance.textContent = formatCurrency(state.mainBalance);
    elements.piggyBalance.textContent = formatCurrency(state.piggyBalance);
}

function updateStatistics() {
    elements.totalTransactions.textContent = state.transactions.length;
    elements.totalSpent.textContent = formatCurrency(state.totalSpent);
    elements.totalSaved.textContent = formatCurrency(state.totalSaved);
    
    const avgRoundup = state.transactions.length > 0 
        ? state.totalSaved / state.transactions.length 
        : 0;
    elements.avgRoundup.textContent = formatCurrency(avgRoundup);
}

function updateTransactionHistory() {
    if (state.transactions.length === 0) {
        elements.transactionHistory.innerHTML = `
            <p class="empty-state">No transactions yet. Start spending to see your savings grow! 🚀</p>
        `;
        return;
    }

    elements.transactionHistory.innerHTML = state.transactions
        .slice()
        .reverse()
        .map(transaction => `
            <div class="transaction-item">
                <div class="transaction-info">
                    <div class="transaction-description">
                        ${transaction.description || 'General Purchase'}
                    </div>
                    <div class="transaction-meta">
                        ${transaction.date} • Rounded to ${formatCurrency(transaction.roundedAmount)}
                    </div>
                </div>
                <div class="transaction-amounts">
                    <div class="transaction-spent">${formatCurrency(transaction.amount)}</div>
                    <div class="transaction-saved">+${formatCurrency(transaction.spareChange)} saved</div>
                </div>
            </div>
        `)
        .join('');
}

function updatePreview() {
    const amount = parseFloat(elements.amountInput.value) || 0;
    
    if (amount <= 0) {
        elements.transactionPreview.classList.add('hidden');
        return;
    }

    const roundTo = getRoundupOption();
    const spareChange = calculateRoundup(amount, roundTo);
    const roundedAmount = amount + spareChange;

    elements.previewSpent.textContent = formatCurrency(amount);
    elements.previewRounded.textContent = formatCurrency(roundedAmount);
    elements.previewSpareChange.textContent = formatCurrency(spareChange);
    elements.transactionPreview.classList.remove('hidden');
}

// Transaction Processing
function processTransaction() {
    const amount = parseFloat(elements.amountInput.value);
    const description = elements.descriptionInput.value.trim();
    const roundTo = getRoundupOption();

    // Validation
    if (!amount || amount <= 0) {
        showNotification('Please enter a valid amount', 'error');
        return;
    }

    if (amount > state.mainBalance) {
        showNotification('Insufficient funds in main account', 'error');
        return;
    }

    // Calculate spare change
    const spareChange = calculateRoundup(amount, roundTo);
    const roundedAmount = amount + spareChange;
    const totalDeduction = amount + spareChange;

    // Update state
    state.mainBalance -= totalDeduction;
    state.piggyBalance += spareChange;
    state.totalSpent += amount;
    state.totalSaved += spareChange;

    // Create transaction record
    const transaction = {
        id: Date.now(),
        amount: amount,
        spareChange: spareChange,
        roundedAmount: roundedAmount,
        description: description,
        date: formatDateTime(new Date()),
        roundTo: roundTo
    };

    state.transactions.push(transaction);

    // Update UI
    updateBalances();
    updateStatistics();
    updateTransactionHistory();
    
    // Clear form
    elements.amountInput.value = '';
    elements.descriptionInput.value = '';
    elements.transactionPreview.classList.add('hidden');

    // Show success notification
    showNotification(
        `Transaction complete! ${formatCurrency(spareChange)} saved to piggy bank 🎉`,
        'success'
    );

    // Save to localStorage
    saveState();
}

function clearHistory() {
    if (state.transactions.length === 0) {
        return;
    }

    if (confirm('Are you sure you want to clear all transaction history? Your balances will remain unchanged.')) {
        state.transactions = [];
        state.totalSpent = 0;
        state.totalSaved = state.piggyBalance; // Keep current piggy bank amount
        
        updateStatistics();
        updateTransactionHistory();
        saveState();
        
        showNotification('Transaction history cleared', 'success');
    }
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Local Storage
function saveState() {
    localStorage.setItem('roundupSavingsState', JSON.stringify(state));
}

function loadState() {
    const savedState = localStorage.getItem('roundupSavingsState');
    if (savedState) {
        const loaded = JSON.parse(savedState);
        Object.assign(state, loaded);
        updateBalances();
        updateStatistics();
        updateTransactionHistory();
    }
}

// Event Listeners
elements.spendBtn.addEventListener('click', processTransaction);

elements.clearHistoryBtn.addEventListener('click', clearHistory);

elements.amountInput.addEventListener('input', updatePreview);

document.querySelectorAll('input[name="roundup"]').forEach(radio => {
    radio.addEventListener('change', updatePreview);
});

// Allow Enter key to submit
elements.amountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        processTransaction();
    }
});

elements.descriptionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        processTransaction();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    showNotification('Welcome to Round-Up Savings Simulator! 💰', 'success');
});
