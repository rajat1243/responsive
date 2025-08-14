document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("dishModal");
    const requestBtn = document.querySelector(".request-btn");
    const cancelBtn = document.querySelector(".cancel-modal");
    const submitBtn = document.querySelector(".submit-modal");

    if (requestBtn && modal && cancelBtn && submitBtn) {
        requestBtn.addEventListener("click", () => {
            modal.style.display = "flex";
            document.body.style.overflow = "hidden";
        });

        [cancelBtn, submitBtn].forEach(btn => {
            btn.addEventListener("click", () => {
                modal.style.display = "none";
                document.body.style.overflow = "auto";
            });
        });

        window.addEventListener("click", (event) => {
            if (event.target === modal) {
                modal.style.display = "none";
                document.body.style.overflow = "auto";
            }
        });

        submitBtn.addEventListener("click", () => {
            alert('Dish request submitted!');
        });
    }

    const video = document.getElementById("promoVideo");
    const playIcon = document.querySelector(".videoarrow");

    if (video && playIcon) {
        video.addEventListener("click", () => {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });

        playIcon.addEventListener("click", () => {
            video.play();
        });

        video.addEventListener("play", () => {
            playIcon.style.display = "none";
        });

        video.addEventListener("pause", () => {
            playIcon.style.display = "block";
        });

        video.addEventListener("ended", () => {
            playIcon.style.display = "block";
        });
    }

    const carousel = document.querySelector('.carousel');
    const leftArrow = document.querySelector('.slide-btn.left');
    const rightArrow = document.querySelector('.slide-btn.right');
    const cards = document.querySelectorAll('.carousel .card');

    if (carousel && leftArrow && rightArrow && cards.length > 0) {
        const getCardScrollWidth = () => {
            const firstCardWidth = cards[0].offsetWidth;
            const computedStyle = window.getComputedStyle(carousel);
            const gap = parseFloat(computedStyle.getPropertyValue('gap'));
            return firstCardWidth + gap;
        };

        let cardScrollWidth = getCardScrollWidth();

        const updateActiveCard = () => {
            const scrollLeft = carousel.scrollLeft;
            const carouselCenterX = scrollLeft + carousel.offsetWidth / 2;

            let closestCard = null;
            let minDistance = Infinity;

            cards.forEach(card => {
                const cardCenterX = card.offsetLeft + card.offsetWidth / 2;
                const distance = Math.abs(cardCenterX - carouselCenterX);

                if (distance < minDistance) {
                    minDistance = distance;
                    closestCard = card;
                }
            });

            cards.forEach(card => card.classList.remove('active'));
            if (closestCard) {
                closestCard.classList.add('active');
            }
        };

        updateActiveCard();

        window.addEventListener('resize', () => {
            cardScrollWidth = getCardScrollWidth();
            updateActiveCard();
        });

        if ('onscrollend' in window) {
            carousel.addEventListener('scrollend', updateActiveCard);
        } else {
            carousel.addEventListener('scroll', () => {
                clearTimeout(carousel.scrollTimeout);
                carousel.scrollTimeout = setTimeout(updateActiveCard, 150);
            });
        }

        leftArrow.addEventListener('click', () => {
            carousel.scrollBy({
                left: -cardScrollWidth,
                behavior: 'smooth'
            });
            setTimeout(updateActiveCard, 350);
        });

        rightArrow.addEventListener('click', () => {
            carousel.scrollBy({
                left: cardScrollWidth,
                behavior: 'smooth'
            });
            setTimeout(updateActiveCard, 350);
        });
    }
});