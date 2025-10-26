document.addEventListener('DOMContentLoaded', function() {
    const createTicketBtn = document.getElementById('createTicketBtn');
    const ticketModal = document.getElementById('ticketModal');
    const deleteModal = document.getElementById('deleteModal');
    const closeModal = document.getElementById('closeModal');
    const closeDeleteModal = document.getElementById('closeDeleteModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const ticketForm = document.getElementById('ticketForm');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    
    let currentDeleteId = null;
    
    loadTickets();
    
    createTicketBtn.addEventListener('click', function() {
        openTicketModal();
    });
    
    closeModal.addEventListener('click', closeTicketModal);
    cancelBtn.addEventListener('click', closeTicketModal);
    
    closeDeleteModal.addEventListener('click', closeDeleteConfirmModal);
    cancelDeleteBtn.addEventListener('click', closeDeleteConfirmModal);
    
    ticketModal.addEventListener('click', function(e) {
        if (e.target === ticketModal) {
            closeTicketModal();
        }
    });
    
    deleteModal.addEventListener('click', function(e) {
        if (e.target === deleteModal) {
            closeDeleteConfirmModal();
        }
    });
    
    ticketForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveTicket();
    });
    
    confirmDeleteBtn.addEventListener('click', function() {
        if (currentDeleteId) {
            deleteTicket(currentDeleteId);
        }
    });
    
    function openTicketModal(ticket = null) {
        clearFormErrors();
        
        if (ticket) {
            document.getElementById('modalTitle').textContent = 'Edit Ticket';
            document.getElementById('ticketId').value = ticket.id;
            document.getElementById('ticketTitle').value = ticket.title;
            document.getElementById('ticketDescription').value = ticket.description || '';
            document.getElementById('ticketStatus').value = ticket.status;
            document.getElementById('ticketPriority').value = ticket.priority || 'medium';
            document.getElementById('submitBtn').textContent = 'Update Ticket';
        } else {
            document.getElementById('modalTitle').textContent = 'Create New Ticket';
            ticketForm.reset();
            document.getElementById('ticketId').value = '';
            document.getElementById('submitBtn').textContent = 'Save Ticket';
        }
        
        ticketModal.classList.add('modal-open');
    }
    
    function closeTicketModal() {
        ticketModal.classList.remove('modal-open');
        ticketForm.reset();
        clearFormErrors();
    }
    
    function openDeleteConfirmModal(ticketId) {
        currentDeleteId = ticketId;
        deleteModal.classList.add('modal-open');
    }
    
    function closeDeleteConfirmModal() {
        deleteModal.classList.remove('modal-open');
        currentDeleteId = null;
    }
    
    function saveTicket() {
        clearFormErrors();
        
        const ticketId = document.getElementById('ticketId').value;
        const title = document.getElementById('ticketTitle').value.trim();
        const description = document.getElementById('ticketDescription').value.trim();
        const status = document.getElementById('ticketStatus').value;
        const priority = document.getElementById('ticketPriority').value;
        
        let hasError = false;
        
        if (!title) {
            showFormError('titleError', 'Title is required');
            hasError = true;
        }
        
        if (!status || !['open', 'in_progress', 'closed'].includes(status)) {
            showFormError('statusError', 'Status must be one of: open, in_progress, or closed');
            hasError = true;
        }
        
        if (hasError) {
            return;
        }
        
        const tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]');
        
        if (ticketId) {
            const index = tickets.findIndex(t => t.id === ticketId);
            if (index !== -1) {
                tickets[index] = {
                    ...tickets[index],
                    title,
                    description,
                    status,
                    priority,
                    updatedAt: new Date().toISOString()
                };
                showToast('Ticket updated successfully!', 'success');
            }
        } else {
            const newTicket = {
                id: generateId(),
                title,
                description,
                status,
                priority,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            tickets.push(newTicket);
            showToast('Ticket created successfully!', 'success');
        }
        
        localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
        closeTicketModal();
        loadTickets();
    }
    
    function deleteTicket(ticketId) {
        let tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]');
        tickets = tickets.filter(t => t.id !== ticketId);
        localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
        
        closeDeleteConfirmModal();
        showToast('Ticket deleted successfully!', 'success');
        loadTickets();
    }
    
    function loadTickets() {
        const tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]');
        const ticketsList = document.getElementById('ticketsList');
        const emptyState = document.getElementById('emptyState');
        
        if (tickets.length === 0) {
            emptyState.style.display = 'block';
            return;
        }
        
        emptyState.style.display = 'none';
        
        tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        ticketsList.innerHTML = tickets.map(ticket => createTicketCard(ticket)).join('');
        
        document.querySelectorAll('.ticket-edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const ticketId = this.getAttribute('data-id');
                const ticket = tickets.find(t => t.id === ticketId);
                if (ticket) {
                    openTicketModal(ticket);
                }
            });
        });
        
        document.querySelectorAll('.ticket-delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const ticketId = this.getAttribute('data-id');
                openDeleteConfirmModal(ticketId);
            });
        });
    }
    
    function createTicketCard(ticket) {
        const statusClass = `status-${ticket.status}`;
        const statusLabel = ticket.status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
        const priorityLabel = ticket.priority ? ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1) : 'Medium';
        const createdDate = new Date(ticket.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        return `
            <div class="ticket-card">
                <div class="ticket-header">
                    <h3 class="ticket-title">${escapeHtml(ticket.title)}</h3>
                    <span class="ticket-status ${statusClass}">${statusLabel}</span>
                </div>
                ${ticket.description ? `<p class="ticket-description">${escapeHtml(ticket.description)}</p>` : ''}
                <div class="ticket-meta">
                    <span class="ticket-priority">Priority: ${priorityLabel}</span>
                    <span class="ticket-date">Created: ${createdDate}</span>
                </div>
                <div class="ticket-actions">
                    <button class="btn btn-sm btn-outline ticket-edit-btn" data-id="${ticket.id}">
                        Edit
                    </button>
                    <button class="btn btn-sm btn-danger ticket-delete-btn" data-id="${ticket.id}">
                        Delete
                    </button>
                </div>
            </div>
        `;
    }
    
    function generateId() {
        return 'ticket_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
    
    function showFormError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }
    
    function clearFormErrors() {
        const errorElements = document.querySelectorAll('.form-error');
        errorElements.forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    }
    
    function showToast(message, type = 'info') {
        const toast = document.getElementById('ticketsToast');
        toast.textContent = message;
        toast.className = 'toast toast-' + type + ' toast-show';
        
        setTimeout(() => {
            toast.classList.remove('toast-show');
        }, 3000);
    }
});
