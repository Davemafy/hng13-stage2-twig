function checkSession() {
    const session = localStorage.getItem('ticketapp_session');
    
    if (!session) {
        window.location.href = '/auth';
        return false;
    }
    
    return true;
}

function logout() {
    localStorage.removeItem('ticketapp_session');
    localStorage.removeItem('ticketapp_current_user');
    window.location.href = '/';
}

function getCurrentUser() {
    const userJson = localStorage.getItem('ticketapp_current_user');
    return userJson ? JSON.parse(userJson) : null;
}

checkSession();

document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
});
