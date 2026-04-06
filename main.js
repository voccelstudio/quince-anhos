/**
 * Main JavaScript for Quinceañera Website
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Countdown Logic
    const targetDate = new Date('April 15, 2026 19:00:00').getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('countdown').innerHTML = "<h3>¡Llegó el gran día!</h3>";
        }
    };

    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    // 2. RSVP Form Logic (WhatsApp Redirection)
    const rsvpForm = document.getElementById('rsvp-form');
    
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(rsvpForm);
            const name = formData.get('name');
            const attendance = formData.get('attendance') === 'si' ? '¡Sí, confirmadísimo!' : 'Lo siento, no podré asistir';
            const dietary = formData.get('dietary');

            const phoneNumber = '595981000000'; // Placeholder
            const message = `¡Hola María Victoria! 👋\n\nConfirmación de Asistencia:\n\n👤 *Nombre:* ${name}\n✨ *Asistencia:* ${attendance}\n💬 *Mensaje:* ${dietary ? dietary : 'Sin comentarios adicionales.'}`;

            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            alert('¡Gracias por confirmar! Serás redirigido a WhatsApp para enviar tu mensaje.');
        });
    }

    // 3. Smooth Scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
