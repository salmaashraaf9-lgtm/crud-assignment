// ********************************inputs
var contactInputName = document.getElementById("nameContact");
var contactInputNumber = document.getElementById("phoneContact");
var contactInputAddress = document.getElementById("emailContact");
var contactInputEmail = document.getElementById("addressContact");
var contactInputGroup = document.getElementById("contactSelect");
var contactInputNotes = document.getElementById("contactDesc");
var contactInputFav = document.getElementById("favoriteContact");
var contactInputEmergency = document.getElementById("emergencyContact");
// ******************************************************************************btns
var contactInputSearch = document.getElementById("searchBtn");
var addBtn = document.getElementById("saveContactBtn");

var currentIndex = null;

var allContact = [];
function addContact() {
  var contact = {
    name: contactInputName.value.trim(),
    number: contactInputNumber.value,
    address: contactInputAddress.value.trim(),
    email: contactInputEmail.value,
    group: contactInputGroup.value,
    notes: contactInputNotes.value.trim(),
    fav: contactInputFav.checked,
    emerg: contactInputEmergency.checked,
  };

  allContact.push(contact);
  localStorage.setItem("contactContainer", JSON.stringify(allContact));
  clearInput();
  displayContact();
}

function clearInput() {
  contactInputName.value = null;
  contactInputNumber.value = null;
  contactInputAddress.value = null;
  contactInputEmail.value = null;
  contactInputGroup.value = null;
  contactInputNotes.value = null;
  contactInputFav.checked = null;
  contactInputEmergency.checked = null;
}

function displayContact() {
  let cartoona = "";

  for (let i = 0; i < allContact.length; i++) {
    cartoona += `
    <div class="col-md-6">
      <div class="profile-card">

        <div class="row align-items-center mb-3">
          <div class="col-auto">
            <div class="avatar-photo">
              ${allContact[i].name.slice(0, 2).toUpperCase()}

              ${
                allContact[i].fav
                  ? `<span class="avatar-badge-fav">
                     <i class="fa-solid fa-star"></i>
                   </span>`
                  : ""
              }

              ${
                allContact[i].emerg
                  ? `<span class="avatar-badge">
                     <i class="fa-solid fa-heart-pulse"></i>
                   </span>`
                  : ""
              }
            </div>
          </div>

          <div class="col">
            <h5 class="mb-1 name-style">${allContact[i].name}</h5>
            <div class="d-flex align-items-center text-muted">
              <div class="icon-colorphone me-2">
                <i class="fa-solid fa-phone"></i>
              </div>
              <span>${allContact[i].number}</span>
            </div>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col d-flex align-items-center text-muted">
            <div class="icon-color-envolop me-2">
              <i class="fa-solid fa-envelope"></i>
            </div>
            <span>${allContact[i].email}</span>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col d-flex align-items-center text-muted">
            <div class="icon-colorlocation me-2">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <span>${allContact[i].address}</span>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col gap-2 d-flex">
            <span class="friends">${allContact[i].group}</span>

            ${
              allContact[i].emerg
                ? `<span class="Emergency">
                   <i class="fa-solid fa-heart-pulse"></i> Emergency
                 </span>`
                : ""
            }
          </div>
        </div>

        <hr class="my-3">

        <div class="contact-actions row">
          <div class="col d-flex justify-content-between align-items-center">

            <div class="d-flex gap-3">
              <a href="tel:${allContact[i].number}" class="phone-style">
                <i class="fa-solid fa-phone"></i>
              </a>

              <a href="mailto:${allContact[i].email}" class="envelope-style">
                <i class="fa-solid fa-envelope"></i>
              </a>
            </div>

            <div class="d-flex gap-3">
              <i class="fa-regular fa-star star-style ${
                allContact[i].fav ? "favorite" : ""
              }"></i>
              <i class="fa-solid fa-heart-pulse heart-style ${
                allContact[i].emerg ? "emergency" : ""
              }"></i>
            <i class="fa-solid fa-pencil pencile-style" onclick="updateInput(${i})"  data-bs-toggle="modal" data-bs-target="#exampleModal"></i>


              <i class="fa-solid fa-trash trash-style" onclick="deleteContact(${i})"></i>

            </div>

          </div>
        </div>

      </div>
    </div>
    `;
  }

  document.getElementById("rowContacts").innerHTML = cartoona;
  document.getElementById("noContact").classList.add("d-none");
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      allContact.splice(index, 1);
      displayContact();
      localStorage.setItem("productContainer", JSON.stringify(allContact));

      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}

// catch element => search
function searchInput() {
  // 1-take value of it
  var term = contactInputSearch.value;
  // 2- search about value in array by name
  // 3-if old name in input = new name in search however lower or upper
  //   4- slice = take from name (start , count)
  // 5-use backtech(to put html in js) => use Template Literal( to put var in bachtech html)
  // 6- if you choose fav = true(?:"") = display star
  cartona = "";
  for (let i = 0; i < allContact.length; i++) {
    if (
      allContact[i].name.toLowerCase().includes(term.toLowerCase()) ||
      allContact[i].number.toString().includes(term) ||
      allContact[i].email.toLowerCase().includes(term.toLowerCase())
    ) {
      cartona += `    <div class="col-md-6">
                            <div class="profile-card">

                                <div class="row align-items-center mb-3">
                                        <div class="col-auto">
                                            <div class="avatar-photo">
                                            
                                                    ${allContact[i].name
                                                      .slice(0, 2)
                                                      .toUpperCase()}

                                                    ${
                                                      allContact[i].fav
                                                        ? `<span class="avatar-badge-fav">
                                                    <i class="fa-solid fa-star"></i></span>`
                                                        : ""
                                                    }

              ${
                allContact[i].emerg
                  ? `<span class="avatar-badge">
                     <i class="fa-solid fa-heart-pulse"></i>
                   </span>`
                  : ""
              }
            </div>
          </div>

          <div class="col">
            <h5 class="mb-1 name-style">${allContact[i].name}</h5>
            <div class="d-flex align-items-center text-muted">
              <div class="icon-colorphone me-2">
                <i class="fa-solid fa-phone"></i>
              </div>
              <span>${allContact[i].number}</span>
            </div>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col d-flex align-items-center text-muted">
            <div class="icon-color-envolop me-2">
              <i class="fa-solid fa-envelope"></i>
            </div>
            <span>${allContact[i].email}</span>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col d-flex align-items-center text-muted">
            <div class="icon-colorlocation me-2">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <span>${allContact[i].address}</span>
          </div>
        </div>

        <div class="row mb-3">
          <div class="col gap-2 d-flex">
            <span class="friends">${allContact[i].group}</span>

            ${
              allContact[i].emerg
                ? `<span class="Emergency">
                   <i class="fa-solid fa-heart-pulse"></i> Emergency
                 </span>`
                : ""
            }
          </div>
        </div>

        <hr class="my-3">

        <div class="contact-actions row">
          <div class="col d-flex justify-content-between align-items-center">

            <div class="d-flex gap-3">
              <a href="tel:${allContact[i].number}" class="phone-style">
                <i class="fa-solid fa-phone"></i>
              </a>

              <a href="mailto:${allContact[i].email}" class="envelope-style">
                <i class="fa-solid fa-envelope"></i>
              </a>
            </div>

            <div class="d-flex gap-3">
              <i class="fa-regular fa-star star-style ${
                allContact[i].fav ? "favorite" : ""
              }"></i>
              <i class="fa-solid fa-heart-pulse heart-style ${
                allContact[i].emerg ? "emergency" : ""
              }"></i>
              <i class="fa-solid fa-pencil pencile-style"onclick="updateInput(${i})"  data-bs-toggle="modal" data-bs-target="#exampleModal"></i>

              <i class="fa-solid fa-trash trash-style" onclick="deleteContact(${i})"></i>

            </div>

          </div>
        </div>

      </div>
    </div>
    `;
    }
  }
  document.getElementById("rowContacts").innerHTML = cartona;
}

function updateInput(index) {
  currentIndex = index;

  contactInputName.value = allContact[index].name;
  contactInputNumber.value = allContact[index].number;
  contactInputAddress.value = allContact[index].address;
  contactInputEmail.value = allContact[index].email;
  contactInputGroup.value = allContact[index].group;
  contactInputNotes.value = allContact[index].notes;
  contactInputFav.checked = allContact[index].fav;
  contactInputEmergency.checked = allContact[index].emerg;

  addBtn.innerHTML = "Update Contact";
}

function submitContact() {
    if (!validation()) return;
  var contact = {
    name: contactInputName.value.trim(),
    number: contactInputNumber.value,
    address: contactInputAddress.value.trim(),
    email: contactInputEmail.value,
    group: contactInputGroup.value,
    notes: contactInputNotes.value.trim(),
    fav: contactInputFav.value,
    emerg: contactInputEmergency.value,
  };


  allContact.splice(currentIndex,1,contact)

    addBtn.innerHTML = "update Contact";
  

  localStorage.setItem("productContainer", JSON.stringify(allContact));
  displayContact();
  clearInput();
}

function validation() {
    var nameRegex = /^[a-zA-Z\s]{3,19}$/;
    var phoneRegex = /^(010|011|012|015)[0-9]{8}$/;
    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

var addressRegex = /^[a-zA-Z0-9\s,.-]{5,}$/;
var notesRegex = /^.{0,200}$/;



  if ( nameRegex.test(contactInputName.value)) {
  contactInputName.classList.add("is-valid")
    
  }
  else{
    contactInputName.classList.add("is-invalid")
  }
  if (phoneRegex.test(contactInputNumber.value)) {
  contactInputNumber.classList.add("is-valid")
    
  }
  else{
    contactInputNumber.classList.add("is-invalid")
  }  
  if (emailRegex.test(contactInputEmail.value)) {
contactInputEmail.classList.add("is-valid")
    
  }
  else{
    contactInputEmail.classList.add("is-invalid")
  } 
   if (addressRegex.test(contactInputAddress.value)) {
  contactInputAddress.classList.add("is-valid")
    
  }
  else{
    contactInputAddress.classList.add("is-invalid")
  }  if (notesRegex.test(contactInputNotes.value)) {
  contactInputNotes.classList.add("is-valid")
    
  }
  else{
    contactInputNotes.classList.add("is-invalid")
  }

}
