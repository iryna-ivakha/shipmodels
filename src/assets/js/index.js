document.addEventListener('DOMContentLoaded', () => {
    // Lightbox Logic
    const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');

    if (lightboxTriggers.length > 0) {
        // Create lightbox elements
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox hidden';

        const img = document.createElement('img');
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.className = 'lightbox-close';

        lightbox.appendChild(img);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);

        lightboxTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                img.src = trigger.href;
                lightbox.classList.remove('hidden');
                document.body.classList.add('no-scroll');
            });
        });

        const closeLightbox = () => {
            lightbox.classList.add('hidden');
            document.body.classList.remove('no-scroll');
        };

        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
                closeLightbox();
            }
        });
    }

    // Random Model Logic
    const randomContainer = document.getElementById('random-model-container');
    if (randomContainer) {
        fetch('/api/models.json')
            .then(response => response.json())
            .then(data => {
                const currentLocale = document.documentElement.lang;
                const localModels = data.filter(model => model.locale === currentLocale);

                if (localModels.length > 0) {
                    const randomModel = localModels[Math.floor(Math.random() * localModels.length)];
                    randomContainer.innerHTML = `
                        <article class="card">
                            <div class="card-img-wrapper">
                                <img src="${randomModel.image}" alt="${randomModel.title}">
                            </div>
                            <div class="card-body">
                                <h3>${randomModel.title}</h3>
                                <a href="${randomModel.url}" class="btn btn-primary">View Model</a>
                            </div>
                        </article>
                    `;
                } else {
                    randomContainer.innerHTML = '<p>No models found.</p>';
                }
            })
            .catch(err => {
                console.error('Error loading models:', err);
                randomContainer.innerHTML = '<p>Error loading recommendations.</p>';
            });
    }

    // Contact Form Logic (Placeholder for EmailJS)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const status = document.getElementById('form-status');

            // Check honeypot
            const honey = document.getElementById('honey').value;
            if (honey) {
                return; // Spam detected
            }

            status.textContent = "Sending...";

            // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
            //     .then(() => {
            //         status.textContent = "Message sent successfully!";
            //         contactForm.reset();
            //     }, (error) => {
            //         status.textContent = "Failed to send message. Please try later.";
            //         console.log('FAILED...', error);
            //     });

            // Simulate success for now
            setTimeout(() => {
                status.textContent = "Message sent successfully! (Simulation)";
                contactForm.reset();
            }, 1000);
        });
    }
});
