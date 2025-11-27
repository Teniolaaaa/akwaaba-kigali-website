// Reservation Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const reservationForm = document.getElementById('reservationForm');
    
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                guests: document.getElementById('guests').value,
                message: document.getElementById('message').value
            };
            
            // Create WhatsApp message
            const whatsappMessage = `*New Reservation Request*%0A%0A` +
                `Name: ${formData.name}%0A` +
                `Email: ${formData.email}%0A` +
                `Phone: ${formData.phone}%0A` +
                `Date: ${formData.date}%0A` +
                `Time: ${formData.time}%0A` +
                `Guests: ${formData.guests}%0A` +
                `Special Requests: ${formData.message || 'None'}`;
            
            // Redirect to WhatsApp
            const whatsappURL = `https://wa.me/250784844055?text=${whatsappMessage}`;
            window.open(whatsappURL, '_blank');
            
            // Show confirmation message
            alert('Thank you! You will be redirected to WhatsApp to complete your reservation.');
            
            // Reset form
            reservationForm.reset();
        });
        
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }
    }
});
