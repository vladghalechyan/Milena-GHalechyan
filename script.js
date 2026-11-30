
function openInvitation() {
    const envelope = document.getElementById("envelope");
    const opening = document.getElementById("opening");
    const invitation = document.getElementById("mainInvitation");

    envelope.classList.add("open");

    setTimeout(() => {
        opening.classList.add("hide");
        invitation.classList.add("show");
    }, 1400);
}
