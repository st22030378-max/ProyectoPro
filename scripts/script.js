document.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome!!!");


  // CONSTANTS: Elements and starting data
  
  // We begin by creating an array with some sample cards (image + description).
  // Then, we select all the important parts of the page like the gallery, templates,
  // popups (modals), profile info, and buttons. These are the elements we’ll use
  // later to show information and allow user interactions.
  const cards = [
    {
      image:
        "https://i.pinimg.com/736x/c5/bf/ff/c5bfffeaff090d184d2b3314d203e3a1.jpg",
      description: "lovelove",
    },
    {
      image:
        "https://i.pinimg.com/736x/eb/65/0a/eb650aabe629c35ffaeeaac39bdc51f7.jpg",
      description: "calamardo guapo",
    },
    {
      image:
        "https://i.pinimg.com/originals/94/10/d6/9410d6cf993a8f56e1e9c995ba147034.jpg",
      description: "uhhh",
    },
  ];

  const placeGalleryList = document.querySelector(".places-gallery__list"); // The container (list) where cards will be added
  const template = document.querySelector("#template-place-card"); // The hidden HTML template used to create new cards
  const modalNewPlace = document.getElementById("modal-add-place"); // Popup that lets the user add a new place
  const modalEditProfile = document.getElementById("modal-edit-profile"); // Popup that lets the user edit their profile
  const travelerProfileAddPlaceBtn = document.querySelector(
    ".traveler-profile__add-place-btn"
  ); // Button next to the profile for opening "add new place"
  const travelerProfileName = document.querySelector(".traveler-profile__name"); // The traveler’s current name on the profile
  const travelerProfileBio = document.querySelector(".traveler-profile__bio"); // The traveler’s current bio (short description)
  const buttonEdit = document.querySelector("#button-edit"); // Button to open the "edit profile" popup
  const modalsClose = document.querySelectorAll(".modal__close"); // All the "X" buttons to close popups
  const modalForms = Array.from(document.querySelectorAll(".modal__form")); // Collects every form inside the popups

  
  // FORM VALIDATION
  
  // This section checks if the forms are filled out correctly.
  // If an input is empty or invalid, the submit button is disabled
  // and an error message is shown. If everything is correct,
  // the button becomes active so the user can continue.
  const validarBoton = (modalInputs) => {
    return modalInputs.some((inputElement) => {
      return !inputElement.validity.valid;
    });
  };

  modalForms.forEach((modalForm) => {
    const modalInputs = Array.from(modalForm.querySelectorAll(".modal__input"));
    const modalButton = modalForm.querySelector(".modal__button");

    // At the start, we disable or enable the button depending on validity
    if (validarBoton(modalInputs)) {
      modalButton.disabled = true;
    } else {
      modalButton.disabled = false;
    }

    // Here we listen to every input change and give live feedback
    modalInputs.forEach((modalInput) => {
      modalInput.addEventListener("input", () => {
        const modalError = modalForm.querySelector(
          "#" + modalInput.id + "-error"
        );
        if (!modalInput.validity.valid) {
          modalError.textContent = "There is an error in this field";
          modalError.classList.add("modal__error_visible");
          modalButton.disabled = true;
        } else {
          modalError.textContent = "";
          modalError.classList.remove("modal__error_visible");

          if (!validarBoton(modalInputs)) {
            modalButton.disabled = false;
          }
        }
      });
    });
  });


  // FUNCTION TO CREATE A CARD
  
  // This function takes one card object (with image + description)
  // and builds a new card from the hidden HTML template.
  // It fills the image, the title, and sets up the "like" and "delete" buttons.
  // Finally, it places the card inside the gallery on the page.
  const createCards = (card) => {
    const placeElement = template.content.cloneNode(true);
    placeElement.querySelector(".place-card__image").src = card.image;
    placeElement.querySelector(".place-card__image").alt = card.description;
    placeElement.querySelector(".place-card__title").textContent =
      card.description;

    // "Like" button toggles between active and inactive
    placeElement
      .querySelector(".place-card__like-button")
      .addEventListener("click", (e) => {
        e.target.classList.toggle("place-card__like-button_active");
      });

    // "Delete" button removes the card completely from the list
    placeElement
      .querySelector(".place-card__delete-button")
      .addEventListener("click", (evt) => {
        evt.target.closest(".place-card").remove();
      });

    // Add the finished card into the gallery
    placeGalleryList.appendChild(placeElement);
  };

 
  // INITIAL CARDS
  
  // Here we loop through the starting cards and show them immediately
  // when the page loads, so the gallery isn’t empty at the beginning.
  cards.forEach(createCards);

  // -------------------------------
  // OPEN NEW PLACE MODAL
  // -------------------------------
  // When the user clicks the add-place button, we open the popup
  // that allows them to enter a title and an image link for a new card.
  travelerProfileAddPlaceBtn.addEventListener("click", () => {
    modalNewPlace.classList.add("modal_is-opened");
  });

  // -------------------------------
  // OPEN EDIT PROFILE MODAL
  // -------------------------------
  // When the user clicks the edit button on the profile,
  // we open the profile popup. We also copy the current
  // name and bio into the input fields so the user can
  // see what they have and edit it.
  buttonEdit.addEventListener("click", () => {
    modalEditProfile.classList.add("modal_is-opened");

    // Fill inputs with current profile information
    document.getElementById("edit-name").value =
      travelerProfileName.textContent;
    document.getElementById("edit-bio").value = travelerProfileBio.textContent;
  });

  // -------------------------------
  // CLOSE MODALS
  // -------------------------------
  // Every popup has a close button (the small "X").
  // This listens for clicks on them and then closes
  // the popup by removing the "opened" class.
  modalsClose.forEach((modalClose) => {
    modalClose.addEventListener("click", (evt) => {
      const modal = evt.target.closest(".modal");
      modal.classList.remove("modal_is-opened");
    });
  });

  // -------------------------------
  // ADD NEW CARD FROM FORM
  // -------------------------------
  // When the user fills out the form in the "add new place" popup
  // and clicks create, we grab the values from the inputs
  // and create a new card. If inputs are empty, we show a warning.
  // After creating, we reset the form and close the popup.
  modalNewPlace.querySelector("form").addEventListener("submit", (evt) => {
    evt.preventDefault();

    const imageInput = document.getElementById("place-image-url").value;
    const titleInput = document.getElementById("place-title").value;

    if (!imageInput || !titleInput) {
      alert("Please complete all fields.");
      return;
    }

    createCards({ image: imageInput, description: titleInput });
    evt.target.reset();
    modalNewPlace.classList.remove("modal_is-opened");
  });

 
  // SAVE PROFILE CHANGES
  
  // When the user fills out the edit profile form and clicks save,
  // we update the profile name and bio on the page with the new values.
  // Then we close the popup so they can see their updated profile.
  modalEditProfile.querySelector("form").addEventListener("submit", (evt) => {
    evt.preventDefault();
    travelerProfileName.textContent =
      document.getElementById("edit-name").value;
    travelerProfileBio.textContent = document.getElementById("edit-bio").value;
    modalEditProfile.classList.remove("modal_is-opened");
  });
});
