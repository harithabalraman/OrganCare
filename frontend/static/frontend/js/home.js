const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const storySlides = Array.from(document.querySelectorAll('.story-slide'));
const storyDots = Array.from(document.querySelectorAll('.story-dot'));
const previousStory = document.querySelector('.story-prev');
const nextStory = document.querySelector('.story-next');
const storyTrack = document.querySelector('.story-track');

if (storySlides.length) {
    let activeStory = 0;
    let trackIndex = 1;
    let isMoving = false;

    const firstClone = storySlides[0].cloneNode(true);
    const lastClone = storySlides[storySlides.length - 1].cloneNode(true);
    firstClone.setAttribute('aria-hidden', 'true');
    lastClone.setAttribute('aria-hidden', 'true');
    storyTrack.insertBefore(lastClone, storyTrack.firstChild);
    storyTrack.appendChild(firstClone);

    const setTrackPosition = (animate = true) => {
        storyTrack.classList.toggle('no-transition', !animate);
        storyTrack.style.transform = `translateX(-${trackIndex * 100}%)`;
    };

    storyTrack.addEventListener('transitionend', () => {
        isMoving = false;

        if (trackIndex === 0) {
            trackIndex = storySlides.length;
            setTrackPosition(false);
        } else if (trackIndex === storySlides.length + 1) {
            trackIndex = 1;
            setTrackPosition(false);
        }
    });

    const showStory = (index) => {
        if (isMoving) return;

        activeStory = (index + storySlides.length) % storySlides.length;
        trackIndex = activeStory + 1;
        isMoving = true;
        setTrackPosition(true);

        storySlides.forEach((slide, slideIndex) => {
            slide.classList.toggle('active', slideIndex === activeStory);
            slide.setAttribute('aria-hidden', String(slideIndex !== activeStory));
        });

        storyDots.forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === activeStory);
            dot.setAttribute('aria-selected', String(dotIndex === activeStory));
        });
    };

    const showNext = () => {
        if (isMoving) return;

        isMoving = true;
        trackIndex += 1;

        if (trackIndex > storySlides.length) {
            activeStory = 0;
        } else {
            activeStory = trackIndex - 1;
        }

        setTrackPosition(true);

        storySlides.forEach((slide, slideIndex) => {
            slide.classList.toggle('active', slideIndex === activeStory);
            slide.setAttribute('aria-hidden', String(slideIndex !== activeStory));
        });

        storyDots.forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === activeStory);
            dot.setAttribute('aria-selected', String(dotIndex === activeStory));
        });
    };

    const showPrevious = () => {
        if (isMoving) return;

        isMoving = true;
        trackIndex -= 1;

        if (trackIndex < 1) {
            activeStory = storySlides.length - 1;
        } else {
            activeStory = trackIndex - 1;
        }

        setTrackPosition(true);

        storySlides.forEach((slide, slideIndex) => {
            slide.classList.toggle('active', slideIndex === activeStory);
            slide.setAttribute('aria-hidden', String(slideIndex !== activeStory));
        });

        storyDots.forEach((dot, dotIndex) => {
            dot.classList.toggle('active', dotIndex === activeStory);
            dot.setAttribute('aria-selected', String(dotIndex === activeStory));
        });
    };

    const startAutoplay = () => {
        window.clearInterval(window.organCareStoryTimer);
        window.organCareStoryTimer = window.setInterval(showNext, 4500);
    };

    previousStory?.addEventListener('click', () => {
        showPrevious();
        startAutoplay();
    });

    nextStory?.addEventListener('click', () => {
        showNext();
        startAutoplay();
    });

    storyDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showStory(index);
            startAutoplay();
        });
    });

    setTrackPosition(false);
    startAutoplay();
}

const fullStories = {
    maya: {
        name: 'Maya',
        credit: 'Maya, kidney transplant recipient',
        eyebrow: 'Kidney transplant',
        badge: '9 years of a new life',
        image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=85',
        quote: 'My transplant gave me more than my health back. It gave me tomorrow.',
        paragraphs: [
            'For years, Maya planned every week around dialysis. Simple outings required careful scheduling, and she often spent appointments wondering whether she would have enough energy to enjoy the next day.',
            'When the call about her kidney transplant came, Maya and her family felt fear, gratitude, and hope at the same time. The care team prepared her for every step and helped her understand what recovery would involve.',
            'Today, Maya is nine years into a healthier life. She volunteers with transplant families, shares honest advice with people preparing for surgery, and keeps her donor and their loved ones in her heart.'
        ]
    },
    daniel: {
        name: 'Daniel',
        credit: 'Daniel, liver transplant recipient',
        eyebrow: 'Liver transplant',
        badge: '14 years of hope',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85',
        quote: 'A stranger’s generosity helped me become a father, a runner, and myself again.',
        paragraphs: [
            'Daniel was facing liver failure and had to stop many of the routines that gave his life structure. Work became difficult, family plans were uncertain, and fatigue followed him everywhere.',
            'After waiting for a compatible match, Daniel received a liver transplant. Recovery was gradual, but with support from his medical team and family, he learned to celebrate each new milestone.',
            'Fourteen years later, Daniel has returned to running and is an active parent. He speaks publicly about the importance of registering as an organ donor and supporting families through difficult decisions.'
        ]
    },
    priya: {
        name: 'Priya',
        credit: 'Priya, heart transplant recipient',
        eyebrow: 'Heart transplant',
        badge: '3 years heart-healthy',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
        quote: 'Every heartbeat now reminds me that one family’s courage changed everything.',
        paragraphs: [
            'Priya lived with advanced heart disease before she was added to the transplant waiting list. She missed celebrations and avoided travel because her health could change without warning.',
            'Her heart transplant brought a difficult recovery and a complete change in routine. Regular checkups, medication, and careful self-care became part of rebuilding her strength.',
            'Three years later, Priya travels, exercises, and spends more time with friends. She honors her donor by supporting others and encouraging people to discuss organ donation openly.'
        ]
    },
    michael: {
        name: 'Michael',
        credit: 'Michael, organ donor family advocate',
        eyebrow: 'Donor family story',
        badge: 'One promise kept alive',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85',
        quote: 'Registering in my brother’s name felt like turning grief into help for others.',
        paragraphs: [
            'Michael’s brother always believed in helping people when they needed it most. After his sudden passing, Michael and his family faced an emotional conversation about organ and tissue donation.',
            'Knowing his brother had registered as a donor helped give the family clarity during a painful moment. The care team answered questions patiently and made sure every decision was understood.',
            'Michael now shares his family’s experience with community groups. He explains that donation is about informed choice, family support, and the possibility of hope for others.'
        ]
    }
};

const storyModal = document.querySelector('#story-modal');
const storyModalImage = document.querySelector('#story-modal-img');
const storyModalBadge = document.querySelector('#story-modal-badge');
const storyModalEyebrow = document.querySelector('#story-modal-eyebrow');
const storyModalName = document.querySelector('#story-modal-name');
const storyModalQuote = document.querySelector('#story-modal-quote');
const storyModalBody = document.querySelector('#story-modal-body');
const storyModalCredit = document.querySelector('#story-modal-credit');

const openStoryModal = (storyKey) => {
    const story = fullStories[storyKey];
    if (!story || !storyModal) return;

    window.clearInterval(window.organCareStoryTimer);
    storyModalImage.src = story.image;
    storyModalImage.alt = `${story.name} smiling`;
    storyModalBadge.textContent = story.badge;
    storyModalEyebrow.textContent = story.eyebrow;
    storyModalName.textContent = story.name;
    storyModalQuote.textContent = `“${story.quote}”`;
    storyModalCredit.textContent = `— ${story.credit}`;
    storyModalBody.innerHTML = story.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('');
    storyModal.classList.add('open');
    storyModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('story-modal-open');
};

const closeStoryModal = () => {
    if (!storyModal) return;
    storyModal.classList.remove('open');
    storyModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('story-modal-open');
    window.organCareStoryTimer = window.setInterval(() => {
        document.querySelector('.story-next')?.click();
    }, 4500);
};

document.querySelectorAll('[data-story-read]').forEach((button) => {
    button.addEventListener('click', () => openStoryModal(button.dataset.storyRead));
});

document.querySelectorAll('[data-story-close]').forEach((button) => {
    button.addEventListener('click', closeStoryModal);
});

const authModal = document.querySelector('#auth-modal');
const authTabs = Array.from(document.querySelectorAll('[data-auth-tab]'));
const authPanels = Array.from(document.querySelectorAll('[data-auth-panel]'));
const authSubtitle = document.querySelector('#auth-subtitle');
const authStatus = document.querySelector('.auth-status');

const switchAuthTab = (tabName) => {
    authTabs.forEach((tab) => {
        const isActive = tab.dataset.authTab === tabName;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
    });

    authPanels.forEach((panel) => {
        panel.hidden = panel.dataset.authPanel !== tabName;
    });

    if (authSubtitle) {
        authSubtitle.textContent = tabName === 'login'
            ? 'Sign in to continue'
            : 'Create your OrganCare account';
    }
    if (authStatus) authStatus.textContent = '';
};

const openAuthModal = (tabName = 'login') => {
    if (!authModal) return;
    switchAuthTab(tabName);
    authModal.classList.add('open');
    authModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('auth-open');
};

const closeAuthModal = () => {
    if (!authModal) return;
    authModal.classList.remove('open');
    authModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('auth-open');
};

document.querySelectorAll('[data-auth-open]').forEach((button) => {
    button.addEventListener('click', () => openAuthModal(button.dataset.authOpen));
});

document.querySelectorAll('[data-auth-close]').forEach((button) => {
    button.addEventListener('click', closeAuthModal);
});

authTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchAuthTab(tab.dataset.authTab));
});

document.querySelectorAll('.password-toggle').forEach((button) => {
    button.addEventListener('click', () => {
        const input = button.parentElement.querySelector('input');
        const showPassword = input.type === 'password';
        input.type = showPassword ? 'text' : 'password';
        button.textContent = showPassword ? 'Hide' : 'Show';
        button.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
    });
});

authPanels.forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const isLogin = form.dataset.authPanel === 'login';
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        if (authStatus) {
            authStatus.textContent = isLogin
                ? 'Sign-in details received. Welcome back!'
                : 'Registration details received. Welcome to OrganCare!';
        }
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeStoryModal();
        closeAuthModal();
        closeResourceModal();
    }
});

document.querySelectorAll('.faq-question').forEach((question) => {
    question.addEventListener('click', () => {
        const isOpen = question.getAttribute('aria-expanded') === 'true';
        const answer = question.nextElementSibling;
        question.setAttribute('aria-expanded', String(!isOpen));
        question.querySelector('.faq-plus').textContent = isOpen ? '+' : '−';
        answer?.classList.toggle('open', !isOpen);
    });
});

const resourceDetails = {
    donor: {
        title: 'Become an organ donor',
        intro: 'Use these practical steps to understand eligibility and make an informed donor choice.',
        items: [
            'Check official donor registration in your country',
            'Review which organs and tissues you can register',
            'Discuss your decision with family and close contacts',
            'Keep registration and health information updated'
        ]
    },
    recipient: {
        title: 'Prepare for transplant',
        intro: 'Ask your transplant coordinator for advice tailored to your medical needs.',
        items: [
            'Complete the required medical evaluations',
            'Understand waiting-list criteria and updates',
            'Plan transportation and support for surgery',
            'Prepare for medication and follow-up care'
        ]
    },
    family: {
        title: 'Support for families',
        intro: 'Families may need both emotional and practical support before and after a transplant.',
        items: [
            'Ask for social worker or counselor support',
            'Use a family checklist for appointments',
            'Arrange meals, transport, and caregiving',
            'Join a verified donor or recipient support group'
        ]
    }
};

const resourceModal = document.querySelector('#resource-modal');
const resourceModalTitle = document.querySelector('#resource-modal-title');
const resourceModalIntro = document.querySelector('#resource-modal-intro');
const resourceModalList = document.querySelector('#resource-modal-list');

const openResourceModal = (resourceKey) => {
    const details = resourceDetails[resourceKey];
    if (!details || !resourceModal) return;

    resourceModalTitle.textContent = details.title;
    resourceModalIntro.textContent = details.intro;
    resourceModalList.innerHTML = details.items
        .map((item) => `<div><span>${item}</span><span aria-hidden="true">✓</span></div>`)
        .join('');
    resourceModal.classList.add('open');
    resourceModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('resource-modal-open');
};

const closeResourceModal = () => {
    if (!resourceModal) return;
    resourceModal.classList.remove('open');
    resourceModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('resource-modal-open');
};

document.querySelectorAll('[data-resource]').forEach((button) => {
    button.addEventListener('click', () => openResourceModal(button.dataset.resource));
});

document.querySelectorAll('[data-resource-close]').forEach((button) => {
    button.addEventListener('click', closeResourceModal);
});
