const contactForm = document.getElementById('contactForm');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const successMessage = document.getElementById('successMessage');

if (contactForm && nameInput && emailInput && messageInput && successMessage) {
  function validateName() {
    const nameError = document.getElementById('nameError');

    if(nameInput.value.trim().length < 3) {
      nameError.textContent = 'El nombre debe tener mínimo 3 caracteres';
      return false;
    }

    nameError.textContent = '';
    return true;
  }

  function validateEmail() {
    const emailError = document.getElementById('emailError');

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regex.test(emailInput.value)) {
      emailError.textContent = 'Ingrese un correo válido';
      return false;
    }

    emailError.textContent = '';
    return true;
  }

  function validateMessage() {
    const messageError = document.getElementById('messageError');

    if(messageInput.value.trim().length < 10) {
      messageError.textContent = 'El mensaje debe tener mínimo 10 caracteres';
      return false;
    }

    messageError.textContent = '';
    return true;
  }

  nameInput.addEventListener('input', validateName);
  emailInput.addEventListener('input', validateEmail);
  messageInput.addEventListener('input', validateMessage);

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const validName = validateName();
    const validEmail = validateEmail();
    const validMessage = validateMessage();

    if(validName && validEmail && validMessage) {
      successMessage.classList.remove('d-none');
      contactForm.reset();
    }
  });
}

const darkModeButton = document.getElementById('darkModeToggle');

if (darkModeButton) {
  darkModeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    localStorage.setItem(
      'darkMode',
      document.body.classList.contains('dark-mode')
    );
  });
}

window.addEventListener('load', () => {
  const darkMode = localStorage.getItem('darkMode');

  if(darkMode === 'true') {
    document.body.classList.add('dark-mode');
  }
});

const newsContainer = document.getElementById('newsContainer');

if (newsContainer) {
  const newsData = [
    {
      title: 'Festival Cultural',
      description: 'Nueva actividad cultural realizada en la comuna.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac'
    },
    {
      title: 'Operativo de Salud',
      description: 'Atención gratuita para vecinos de sectores rurales.',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846'
    },
    {
      title: 'Nuevas Áreas Verdes',
      description: 'Proyecto de mejoramiento urbano en espacios públicos.',
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72'
    }
  ];

  function renderNews() {
    newsData.forEach(news => {
      newsContainer.innerHTML += `
        <div class="col-lg-4">
          <div class="card shadow-sm border-0 h-100">
            <img src="${news.image}" class="card-img-top" alt="${news.title}">

            <div class="card-body">
              <h5>${news.title}</h5>
              <p>${news.description}</p>
            </div>
          </div>
        </div>
      `;
    });
  }

 renderNews();
}

const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if(window.scrollY > 300) {
      scrollTopBtn.style.display = 'block';
    } else {
      scrollTopBtn.style.display = 'none';
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

const serviceButtons = document.querySelectorAll('.service-btn');

serviceButtons.forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = 'Información Cargada';
  });
});

AOS.init({
  duration: 1000,
  once: true
});

window.addEventListener('load', () => {
  const loader = document.getElementById('loader');

  setTimeout(() => {
    loader.style.display = 'none';
  }, 1500);
});

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});

