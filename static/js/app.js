const form = document.getElementById("profileForm");
const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const imageInput = document.getElementById("image_url");
const feedback = document.getElementById("feedback");
const submitButton = document.getElementById("submitButton");
const bioCount = document.getElementById("bioCount");

const profileName = document.getElementById("profileName");
const profileBio = document.getElementById("profileBio");
const profileImage = document.getElementById("profileImage");
const avatarPlaceholder = document.getElementById("avatarPlaceholder");
const stageCaption = document.getElementById("stageCaption");

bioInput.addEventListener("input", () => {
    bioCount.textContent = `${bioInput.value.length} / 300`;
});

function showError(message) {
    feedback.textContent = message;
    feedback.className = "feedback error";
}

function showSuccess(message) {
    feedback.textContent = message;
    feedback.className = "feedback success";
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    feedback.textContent = "";
    feedback.className = "feedback";
    submitButton.disabled = true;

    const payload = {
        name: nameInput.value,
        bio: bioInput.value,
        image_url: imageInput.value
    };

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong. Please try again.");
        }

        // Build every user-provided text field with textContent, never innerHTML.
        const profile = result.profile;
        profileName.textContent = profile.name;
        profileBio.textContent = profile.bio;
        avatarPlaceholder.textContent = profile.name.charAt(0).toUpperCase();

        // If the remote image cannot load, keep the initials placeholder visible.
        profileImage.onload = () => {
            profileImage.hidden = false;
            avatarPlaceholder.hidden = true;
        };
        profileImage.onerror = () => {
            profileImage.hidden = true;
            avatarPlaceholder.hidden = false;
            showError("Profile created, but the image could not be loaded. Check that the link points directly to an image.");
        };
        profileImage.src = profile.image_url;

        stageCaption.textContent = "Your profile card is ready. Looking good!";
        showSuccess(result.message);
    } catch (error) {
        showError(error.message);
    } finally {
        submitButton.disabled = false;
    }
});
