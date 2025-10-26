document.addEventListener('DOMContentLoaded', function() {
    const user = getCurrentUser();
    
    if (user) {
        const welcomeMessage = document.getElementById('welcomeMessage');
        if (welcomeMessage) {
            welcomeMessage.textContent = `Welcome back, ${user.name}!`;
        }
    }
    
    updateStatistics();
});

function updateStatistics() {
    const tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]');
    
    const totalTickets = tickets.length;
    const openTickets = tickets.filter(t => t.status === 'open').length;
    const progressTickets = tickets.filter(t => t.status === 'in_progress').length;
    const closedTickets = tickets.filter(t => t.status === 'closed').length;
    
    document.getElementById('totalTickets').textContent = totalTickets;
    document.getElementById('openTickets').textContent = openTickets;
    document.getElementById('progressTickets').textContent = progressTickets;
    document.getElementById('closedTickets').textContent = closedTickets;
    
    const activityMessage = document.getElementById('activityMessage');
    if (totalTickets === 0) {
        activityMessage.textContent = 'You haven\'t created any tickets yet. Head to the Ticket Management page to create your first ticket.';
    } else if (openTickets > 0) {
        activityMessage.textContent = `You have ${openTickets} open ticket${openTickets > 1 ? 's' : ''} waiting to be addressed. Keep up the great work!`;
    } else if (progressTickets > 0) {
        activityMessage.textContent = `You have ${progressTickets} ticket${progressTickets > 1 ? 's' : ''} in progress. You're making great progress!`;
    } else {
        activityMessage.textContent = 'All your tickets are closed. Great job staying on top of things!';
    }
}
