// পেজ লোড হলে চেক করুন
window.addEventListener("load", function() {
    const currentUser = localStorage.getItem("currentUser");
    
    if (currentUser) {
        showMainContent();
    } else {
        showAuthModal();
    }
});

// লগইন/রেজিস্টার ফর্ম টগল
function toggleAuth() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    
    loginForm.classList.toggle("form-hidden");
    loginForm.classList.toggle("form-active");
    registerForm.classList.toggle("form-hidden");
    registerForm.classList.toggle("form-active");
}

// মূল কন্টেন্ট দেখান
function showMainContent() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    document.getElementById("authModal").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");
    document.getElementById("username").textContent = "Welcome, " + currentUser.username;
    
    loadProfilePic();
    setupProfileMenu();
    loadPhotos();
    setupPhotoUpload();
    setupContactButton();
    setupLogoutButton();
}

// প্রোফাইল মেনু সেটআপ
function setupProfileMenu() {
    const profilePicBtn = document.getElementById("profilePicBtn");
    const profileDropdown = document.getElementById("profileDropdown");
    const uploadProfileBtn = document.getElementById("uploadProfileBtn");
    const viewProfileBtn = document.getElementById("viewProfileBtn");
    const profilePicInput = document.getElementById("profilePicInput");
    const profileMenu = document.querySelector(".profile-menu");
    
    // Profile menu এ hover থাকলে dropdown দেখান
    profileMenu.addEventListener("mouseover", function() {
        profileDropdown.classList.remove("hidden");
    });
    
    profileMenu.addEventListener("mouseout", function() {
        profileDropdown.classList.add("hidden");
    });
    
    // Dropdown এ hover থাকলেও দেখা থাকবে
    profileDropdown.addEventListener("mouseover", function() {
        profileDropdown.classList.remove("hidden");
    });
    
    profileDropdown.addEventListener("mouseout", function() {
        profileDropdown.classList.add("hidden");
    });
    
    uploadProfileBtn.addEventListener("click", function() {
        profilePicInput.click();
        profileDropdown.classList.add("hidden");
    });
    
    viewProfileBtn.addEventListener("click", function() {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        let userProfiles = JSON.parse(localStorage.getItem("userProfiles")) || {};
        if (userProfiles[currentUser.id]) {
            document.getElementById("modalImage").src = userProfiles[currentUser.id];
            document.getElementById("photoModal").classList.remove("hidden");
            setupModalButtons();
        } else {
            alert("Profile photo আপলোড করুন!");
        }
        profileDropdown.classList.add("hidden");
    });
    
    profilePicInput.addEventListener("change", function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const currentUser = JSON.parse(localStorage.getItem("currentUser"));
                let userProfiles = JSON.parse(localStorage.getItem("userProfiles")) || {};
                userProfiles[currentUser.id] = e.target.result;
                localStorage.setItem("userProfiles", JSON.stringify(userProfiles));
                loadProfilePic();
                profileDropdown.classList.add("hidden");
            };
            reader.readAsDataURL(file);
        }
    });
}

// মূল কন্টেন্ট লুকান
function showAuthModal() {
    document.getElementById("authModal").classList.remove("hidden");
    document.getElementById("mainContent").classList.add("hidden");
}

// প্রোফাইল পিক লোড করুন
function loadProfilePic() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let userProfiles = JSON.parse(localStorage.getItem("userProfiles")) || {};
    const profilePicBtn = document.getElementById("profilePicBtn");
    
    if (userProfiles[currentUser.id]) {
        profilePicBtn.innerHTML = '<img src="' + userProfiles[currentUser.id] + '" alt="profile" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">';
    }
}

// রেজিস্টার
document.getElementById("registerSubmit").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const username = document.getElementById("regUsername").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;
    
    if (password !== confirmPassword) {
        alert("Password মিলছে না!");
        return;
    }
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    if (users.find(u => u.email === email)) {
        alert("এই ইমেইল ইতিমধ্যে রেজিস্টার করা আছে!");
        return;
    }
    
    users.push({
        id: Date.now(),
        username: username,
        email: email,
        password: password
    });
    
    localStorage.setItem("users", JSON.stringify(users));
    alert("রেজিস্ট্রেশন সফল! এখন লগইন করুন।");
    document.getElementById("registerSubmit").reset();
    toggleAuth();
});

// লগইন
document.getElementById("loginSubmit").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        document.getElementById("loginSubmit").reset();
        showMainContent();
    } else {
        alert("ইমেইল বা পাসওয়ার্ড ভুল!");
    }
});

// লগআউট
function setupLogoutButton() {
    document.getElementById("logoutBtn").addEventListener("click", function() {
        localStorage.removeItem("currentUser");
        document.getElementById("loginSubmit").reset();
        document.getElementById("registerSubmit").reset();
        showAuthModal();
    });
}

// Contact বোতাম
function setupContactButton() {
    document.getElementById("contactButton").addEventListener("click", function() {
        alert("Thanks for clicking! You can email me at alif10101@gmail.com.");
    });
}

// ফটো মডাল 
let currentPhotoIndex = 0;
let currentUserPhotos = [];

function openPhotoModal(index, photos) {
    currentPhotoIndex = index;
    currentUserPhotos = photos;
    document.getElementById("modalImage").src = photos[index].data;
    document.getElementById("photoModal").classList.remove("hidden");
    setupModalButtons();
}

function setupModalButtons() {
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const closeBtn = document.querySelector(".modal-close");
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            currentPhotoIndex = (currentPhotoIndex - 1 + currentUserPhotos.length) % currentUserPhotos.length;
            document.getElementById("modalImage").src = currentUserPhotos[currentPhotoIndex].data;
        });
        
        nextBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            currentPhotoIndex = (currentPhotoIndex + 1) % currentUserPhotos.length;
            document.getElementById("modalImage").src = currentUserPhotos[currentPhotoIndex].data;
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener("click", function() {
            document.getElementById("photoModal").classList.add("hidden");
        });
    }
}

// ফটো লোড করুন
function loadPhotos() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const photoGallery = document.getElementById("photoGallery");
    
    let allPhotos = JSON.parse(localStorage.getItem("allPhotos")) || [];
    const userPhotos = allPhotos.filter(photo => photo.userId === currentUser.id);
    
    photoGallery.innerHTML = "";
    
    if (userPhotos.length === 0) {
        photoGallery.innerHTML = '<div class="empty-message">কোনো ছবি নেই। আপনার প্রথম ছবি আপলোড করুন!</div>';
        return;
    }
    
    userPhotos.forEach(function(photo, index) {
        const photoDiv = document.createElement('div');
        photoDiv.className = 'photo-item';
        photoDiv.innerHTML = '<img src="' + photo.data + '" alt="photo" class="photo-thumbnail"><div class="photo-menu"><button class="three-dots">⋮</button><div class="menu-options hidden"><button class="delete-option" data-photoid="' + photo.id + '">Delete</button></div></div>';
        photoGallery.appendChild(photoDiv);
        
        photoDiv.querySelector('.photo-thumbnail').addEventListener('click', function() {
            openPhotoModal(index, userPhotos);
        });
        
        const threeDotsBtn = photoDiv.querySelector('.three-dots');
        const menuOptions = photoDiv.querySelector('.menu-options');
        
        threeDotsBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            menuOptions.classList.toggle('hidden');
        });
        
        photoDiv.querySelector('.delete-option').addEventListener('click', function() {
            deletePhoto(photo.id);
        });
        
        document.addEventListener('click', function() {
            menuOptions.classList.add('hidden');
        });
    });
}

// ফটো ডিলিট করুন
function deletePhoto(photoId) {
    if (confirm("এই ছবিটি সত্যিই মুছে ফেলতে চান?")) {
        let allPhotos = JSON.parse(localStorage.getItem("allPhotos")) || [];
        allPhotos = allPhotos.filter(photo => photo.id !== photoId);
        localStorage.setItem("allPhotos", JSON.stringify(allPhotos));
        loadPhotos();
    }
}

// ফটো আপলোড সেটআপ
function setupPhotoUpload() {
    document.getElementById("uploadButton").addEventListener("click", uploadPhotos);
}

// ফটো আপলোড করুন
function uploadPhotos() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const photoInput = document.getElementById("photoUpload");
    const uploadStatus = document.getElementById("uploadStatus");
    
    if (photoInput.files.length === 0) {
        uploadStatus.innerHTML = '<p style="color: red;">অনুগ্রহ করে একটি ছবি নির্বাচন করুন!</p>';
        return;
    }
    
    uploadStatus.innerHTML = '';
    let allPhotos = JSON.parse(localStorage.getItem("allPhotos")) || [];
    
    for (let i = 0; i < photoInput.files.length; i++) {
        const file = photoInput.files[i];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const newPhoto = {
                id: Date.now() + Math.random(),
                userId: currentUser.id,
                data: e.target.result,
                uploadedAt: new Date().toLocaleString()
            };
            
            allPhotos.unshift(newPhoto);
            localStorage.setItem("allPhotos", JSON.stringify(allPhotos));
            
            uploadStatus.innerHTML += '<p style="color: green;">✓ ' + file.name + ' সফলভাবে আপলোড হয়েছে!</p>';
        };
        
        reader.readAsDataURL(file);
    }
    
    setTimeout(function() {
        loadPhotos();
        photoInput.value = '';
        uploadStatus.innerHTML = '';
    }, 2000);
}
