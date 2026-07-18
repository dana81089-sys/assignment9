var contactname = document.getElementById('name');
var contactphone = document.getElementById('phone');
var contactemail = document.getElementById('email');
var contactaddress = document.getElementById('address');
var contactgroup = document.getElementById('group');
var contactnotes = document.getElementById('notes');
var favorite = document.getElementById('favorite');
var emergency = document.getElementById('emergency');
var addbtn = document.getElementById('saveContact');
var currentIndex = -1;
var contactlist = [];
addbtn.onclick = craet;

function craet() {
    if (contactname.value.trim() == "") {
        alert("Please enter a name");
        return;
    }

    if (contactphone.value.trim() == "") {
        alert("Please enter a phone number");
        return;
    }

    if (!/^\d{11}$/.test(contactphone.value)) {
        alert("Phone number must be exactly 11 digits");
        return;
    }
    var contactinfo = {
        name: contactname.value,
        phone: contactphone.value,
        email: contactemail.value,
        group: contactgroup.value,
        address: contactaddress.value,
        favorite: favorite.checked,
        emergency: emergency.checked
    }
    if (currentIndex == -1) {
        contactlist.push(contactinfo);
    }
    else {
        contactlist[currentIndex] = contactinfo;
        currentIndex = -1;
    }
    display()
    console.log(contactlist);
}
// ----favbtn
function toggleFavorite(index) {
    contactlist[index].favorite = !contactlist[index].favorite;
    display();
}
//----- emergbtn
function toggleEmergency(index) {
    contactlist[index].emergency = !contactlist[index].emergency;
    display();
}
// ------editbtn
function editContact(index) {

    currentIndex = index;

    contactname.value = contactlist[index].name;
    contactphone.value = contactlist[index].phone;
    contactemail.value = contactlist[index].email;
    contactaddress.value = contactlist[index].address;
    contactgroup.value = contactlist[index].group;

    favorite.checked = contactlist[index].favorite;
    emergency.checked = contactlist[index].emergency;
    var modal = new bootstrap.Modal(document.getElementById("addContactModal"));
    modal.show();

}
//---- deletebtn
function deleteContact(index) {
    contactlist.splice(index, 1);
    display();
}
function display() {
    var favbox = '';
    var emergbox = '';
    var favoriteCount = 0;
    var emergencyCount = 0;
    var box = '';
    for (i = 0; i < contactlist.length; i++) {
        box += ` <div class="col-6">
                            <div class="bg-white rounded-4 card">
                                <div class="d-flex gap-3 p-3">
                                    <div class="position-relative">
                                        <div class="w-60 text-uppercase pink-linear rounded-4 text-white fw-600 fs-5 d-flex justify-content-center align-items-center">
                                            ${contactlist[i].name
                .split(" ")
                .map(word => word[0])
                .join("")
                .substring(0, 2)
                .toUpperCase()}
                                        </div>
                                        ${contactlist[i].favorite ? `
                                            <div class="fav position-absolute rounded-circle wd-25 d-flex align-items-center justify-content-center ">
                                            <i class="fa-solid fa-star fa-2xs" style="color: white;"></i>
                                        </div>`: ''}
                                        
                                        ${contactlist[i].emergency ? `
                                            <div class="emerg position-absolute rounded-circle wd-25 d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-heart-pulse fa-2xs" style="color: white;"></i>
                                        </div>` : ''}
                                    </div>
                                    <div>
                                        <span class="mb-1 fw-600 text-capitalize">${contactlist[i].name}</span>
                                        <div class="d-flex gap-2 align-items-center">
                                            <div class="d-flex justify-content-center align-items-center bg-primary-subtle rounded-1 wd-25">
                                                <i class="fa-solid fa-phone fa-2xs" style="color: rgb(21, 93, 252);"></i>
                                            </div>
                                            <p class="p-0 m-0 text-secondary small">${contactlist[i].phone}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="px-3">
                                    ${contactlist[i].email?`<div class="d-flex gap-2 mb-2">
                                        <div class="d-flex justify-content-center align-items-center wd-25 email rounded-2">
                                            <i class="fa-solid fa-envelope fa-2xs" style="color: rgb(127, 34, 254);"></i>
                                        </div>
                                        <span class="text-light-emphasis small">${contactlist[i].email}</span>
                                    </div>`:""}
                                    
                                   ${contactlist[i].address? `  <div class="d-flex gap-2 mb-3">
                                        <div class="d-flex justify-content-center light-green align-items-center wd-25 email rounded-2">
                                            <i class="fa-solid fa-location-dot green fa-2xs"></i>
                                        </div>
                                      
                                        <span class="text-light-emphasis small">${contactlist[i].address}</span> 
                                        
                                    </div>`: ""}
                                    <div>
                                    ${contactlist[i].group?` <span class="green light-green px-2 py-1 rounded-2 fs-11 fw-medium ">${contactlist[i].group}</span>`:""}
                                       
                                            ${contactlist[i].emergency ?
                `
                <span class="pink light-pink px-2 py-1 rounded-2 fs-11 fw-medium">
        <i class="fa-solid fa-heart-pulse me-1"></i>Emergency
    </span>
    `
                : ""
            }
                                    </div>
                                </div>
                                <div class="d-flex justify-content-between footer-card rounded-bottom-4 p-3 border-top">
                                    <div>
                                        <button class="light-green border-0 rounded-2 btn-w me-1">
                                            <i class="fa-solid fa-phone green fa-xs"></i>
                                        </button>
                                        <button class=" border-0 rounded-2 btn-w email">
                                            <i class="fa-solid fa-envelope fa-2xs" style="color: rgb(127, 34, 254);"></i>
                                        </button>
                                    </div>
                                    <div>
                                       ${contactlist[i].favorite ?
                `
<button onclick="toggleFavorite(${i})" class="light-yellow border-0 rounded-2 btn-w me-2 fav-btn">
    <i class="fa-solid fa-star" style="color: rgb(255,185,0);"></i>
</button>
`
                :
                `
<button onclick="toggleFavorite(${i})" class="bg-transparent border-0 rounded-2 btn-w me-2">
    <i class="fa-regular fa-star text-body-tertiary"></i>
</button>
`
            }
                                        ${contactlist[i].emergency ?
                `
<button onclick="toggleEmergency(${i})" class="light-pink border-0 rounded-2 btn-w me-2 emerg-btn">
    <i class="fa-solid fa-heart-pulse pink"></i>
</button>
`
                :
                `
<button onclick="toggleEmergency(${i})" class="bg-transparent border-0 rounded-2 btn-w me-2">
    <i class="fa-regular fa-heart text-body-tertiary"></i>
</button>
`
            }
                                        <button onclick="editContact(${i})" class="bg-transparent border-0 rounded-2 btn-w me-1 edit-btn">
                                            <i class="fa-solid fa-pen" style="color: rgb(106, 114, 130);"></i>
                                        </button>
                                        <button onclick="deleteContact(${i})" class="bg-transparent border-0 rounded-2 btn-w me-1 delete-btn">
                                            <i class="fa-solid fa-trash" style="color: rgb(106, 114, 130);"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>`
        if (contactlist[i].favorite) {
            favoriteCount++;
            favbox += ` <div class="p-3 w-100 mb-2 d-flex justify-content-between rounded-4 bg-lightgray">
                            <div class="d-flex gap-2">
                                <div
                                    class="w-40 pink-linear rounded-3 text-white d-flex justify-content-center align-items-center">
                                      ${contactlist[i].name
                    .split(" ")
                    .map(word => word[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()}
                                </div>
                                <div>
                                    <span class="fw-medium small m-0 p-0 ">${contactlist[i].name}</span>
                                    <p class="fs-12 text-secondary m-0 p-0">${contactlist[i].phone}</p>
                                </div>
                            </div>
                            <div>
                                <button class="light-green border-0 rounded-2 btn-w me-1">
                                    <i class="fa-solid fa-phone green fa-xs m-0 p-0"></i>
                                </button>
                            </div>

                        </div>`

        }
        if (contactlist[i].emergency) {
            emergencyCount++;
            emergbox += ` <div class="p-3 w-100 mb-2 d-flex justify-content-between rounded-4 bg-lightgray">
                            <div class="d-flex gap-2">
                                <div
                                    class="w-40 pink-linear rounded-3 text-white d-flex justify-content-center align-items-center">
                                      ${contactlist[i].name
                    .split(" ")
                    .map(word => word[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()}
                                </div>
                                <div>
                                    <span class="fw-medium small m-0 p-0 ">${contactlist[i].name}</span>
                                    <p class="fs-12 text-secondary m-0 p-0">${contactlist[i].phone}</p>
                                </div>
                            </div>
                            <div>
                                <button class="light-pink border-0 rounded-2 btn-w me-1">
                                    <i class="fa-solid fa-phone pink fa-xs m-0 p-0"></i>
                                </button>
                            </div>

                        </div>`

        }

    }
    if (box == "") {
        document.getElementById("rowbody").innerHTML = `
        <div class="col-12 d-flex justify-content-center align-items-center my-5">
            <div class="d-flex flex-column align-items-center my-5">
                <div class="w-80 mb-3 bg-lightgray rounded-4 d-flex justify-content-center align-items-center">
                    <i class="fa-solid fa-address-book fa-2xl" style="color: rgb(209, 213, 220);"></i>
                </div>
                <p class="fw-medium text-secondary mb-1">No contacts found</p>
                <p class="small text-body-tertiary">Click "Add Contact" to get started</p>
            </div>
        </div>
    `;
    } else {
        document.getElementById("rowbody").innerHTML = box;
    }
    document.getElementById("total-count").innerHTML = contactlist.length;

    document.getElementById("favorite-count").innerHTML = favoriteCount;

    document.getElementById("emergency-count").innerHTML = emergencyCount;

    if (favbox == "") {
        document.getElementById("fav-contact").innerHTML = `
        <div class="d-flex align-items-center justify-content-center">
            <p class="text-body-tertiary small m-5">No favorites yet</p>
        </div>
    `;
    } else {
        document.getElementById("fav-contact").innerHTML = favbox;
    }

    if (emergbox == "") {
        document.getElementById("emerg-contact").innerHTML = `
        <div class=" d-flex align-items-center justify-content-center">
           <p class="text-body-tertiary small m-5">No emergency contacts</p>
        </div>
    `;
    } else {
        document.getElementById("emerg-contact").innerHTML = emergbox;
    }
}


