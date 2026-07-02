// Default State Object
const DEFAULT_STATE = {
  version: 15,
  profile: {
    name: "Salsya Haerani A.Md.Kep.",
    birth: "Ciamis, 13 Oktober 2002",
    education: "Diploma III Keperawatan",
    institution: "STIKes Muhammadiyah Ciamis",
    graduation: "2025",
    address: "Dusun Babakan Ciminyak RT 06 RW 02, Kelurahan Karyamulya, Kecamatan Cisaga, Kabupaten Ciamis, Jawa Barat 46386",
    phone: "087768677485",
    email: "salsyahaerani.13@gmail.com"
  },
  letter: {
    place: "Ciamis",
    date: "2026-02-24", // Default date matching the template screenshot
    subject: "Lamaran Pekerjaan.",
    hospitalName: "Kepala HRD Rumah Sakit Banjar Patroman.",
    hospitalAddress: "Tempat",
    position: "Perawat",
    salutation: "Dengan hormat,",
    openingParagraph: "Berdasarkan informasi lowongan pekerjaan yang saya peroleh melalui media sosial resmi Instragram Rumah Sakit Banjar Patroman, dengan ini saya mengajukan permohonan lamaran pekerjaan untuk posisi Perawat di Rumah Sakit Banjar Patroman.",
    profileIntro: "Adapun data diri saya sebagai berikut:",
    bodyParagraph: "Saya merupakan lulusan Diploma III Keperawatan STIKes Muhammadiyah Ciamis dengan STR Perawat aktif serta sertifikat BTCLS, Bantuan Hidup Dasar (BHD), dan Perawatan Luka Modern. Saat ini saya bekerja sebagai Perawat ICU di RS Al Arif Ciamis sehingga memiliki pengalaman dalam memberikan asuhan keperawatan kepada pasien kritis dan bekerja sama dalam tim multidisiplin.\nSaya memiliki kemampuan komunikasi yang baik, disiplin, teliti, bertanggung jawab, serta mampu bekerja secara individu maupun dalam tim. Saya siap memberikan pelayanan keperawatan yang profesional dan berkontribusi dalam meningkatkan mutu pelayanan di Rumah Sakit Banjar Patroman.",
    attachmentIntro: "Sebagai bahan pertimbangan, bersama surat ini saya lampirkan dokumen sebagai berikut:",
    closingParagraph: "Demikian surat lamaran ini saya sampaikan. Besar harapan saya dapat diberikan kesempatan mengikuti tahapan seleksi dan wawancara. Atas perhatian dan kesempatan yang diberikan, saya ucapkan terima kasih.",
    closingGreeting: "Hormat saya,"
  },
  attachments: [
    "Dokumen Administrasi Pendukung (KTP/KK)",
    "Daftar Riwayat Hidup (Curriculum Vitae)",
    "Ijazah dan Transkin Nilai",
    "Surat Tanda Registrasi (STR) Perawat",
    "Sertifikat Pelatihan Pendukung (BHD, BTCLS, dan Perawatan Luka Modern)"
  ],
  photo: "" // base64 string
};

let state = null;

// Indonesian month names for date formatting
const MONTHS_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

// Helper: Format date string (YYYY-MM-DD) to Indonesian format
function formatDateId(dateStr) {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  
  const monthName = MONTHS_ID[monthIdx] || "";
  return `${day} ${monthName} ${year}`;
}

// Helper: Get elements from DOM
const el = {
  // Profile Inputs
  name: document.getElementById("input-name"),
  birth: document.getElementById("input-birth"),
  education: document.getElementById("input-education"),
  institution: document.getElementById("input-institution"),
  graduation: document.getElementById("input-graduation"),
  phone: document.getElementById("input-phone"),
  email: document.getElementById("input-email"),
  addressProfile: document.getElementById("input-address-profile"),
  
  // Letter Metadata Inputs
  place: document.getElementById("input-place"),
  date: document.getElementById("input-date"),
  subject: document.getElementById("input-subject"),
  hospital: document.getElementById("input-hospital"),
  address: document.getElementById("input-address"),
  position: document.getElementById("input-position"),
  
  // Modular Paragraph Inputs
  salutation: document.getElementById("input-salutation"),
  openingText: document.getElementById("textarea-opening"),
  profileIntroText: document.getElementById("input-profile-intro"),
  bodyText: document.getElementById("textarea-body"),
  attachmentIntroText: document.getElementById("input-attachment-intro"),
  closingText: document.getElementById("textarea-closing"),
  closingGreeting: document.getElementById("input-closing-greeting"),
  
  // File Uploader & Attachment inputs
  photoInput: document.getElementById("input-photo"),
  newAttachment: document.getElementById("input-new-attachment"),
  attachmentListEditor: document.getElementById("attachment-list-editor"),
  
  // A4 Preview nodes
  previewPhoto: document.getElementById("preview-photo"),
  photoUploadPreview: document.getElementById("photo-upload-preview"),
  previewPlace: document.getElementById("preview-place"),
  previewDate: document.getElementById("preview-date"),
  previewSubject: document.getElementById("preview-subject"),
  previewHospitalName: document.getElementById("preview-recipient-title"),
  previewHospitalAddress: document.getElementById("preview-recipient-address"),
  previewSalutation: document.getElementById("preview-salutation"),
  previewOpeningP: document.getElementById("preview-opening-p"),
  
  previewProfileIntro: document.getElementById("preview-profile-intro"),
  previewName: document.getElementById("preview-name"),
  previewBirth: document.getElementById("preview-birth"),
  previewEducation: document.getElementById("preview-education"),
  previewInstitution: document.getElementById("preview-institution"),
  previewGraduation: document.getElementById("preview-graduation"),
  previewAddressProfile: document.getElementById("preview-address-profile"),
  previewPhone: document.getElementById("preview-phone"),
  previewEmail: document.getElementById("preview-email"),
  
  previewBodyParagraph: document.getElementById("preview-body-paragraph"),
  previewAttachmentIntro: document.getElementById("preview-attachment-intro"),
  previewAttachmentList: document.getElementById("preview-attachment-list"),
  previewClosingParagraph: document.getElementById("preview-closing-paragraph"),
  
  previewClosingGreeting: document.getElementById("preview-closing-greeting"),
  previewSignatureName: document.getElementById("preview-signature-name"),
  
  // Buttons
  btnAddAttachment: document.getElementById("btn-add-attachment"),
  btnRemovePhoto: document.getElementById("btn-remove-photo"),
  btnPrint: document.getElementById("btn-print"),
  btnCopy: document.getElementById("btn-copy"),
  btnResetTop: document.getElementById("btn-reset-top"),
  btnResetBottom: document.getElementById("btn-reset-bottom")
};

// Initialize Application
function initApp() {
  const savedState = localStorage.getItem("nurse_letter_state");
  if (savedState) {
    try {
      state = JSON.parse(savedState);
      // If version is not matching version 15, force override to new default words
      if (state.version !== 15) {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      }
    } catch (e) {
      console.error("Gagal memuat data dari localStorage. Reset ke default.", e);
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  } else {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  // Populate form fields
  populateFormFields();

  // Bind Events
  bindEvents();

  // Trigger preview updates
  updatePreview();
}

// Populate UI Form Fields from State
function populateFormFields() {
  // Profile
  el.name.value = state.profile.name || "";
  el.birth.value = state.profile.birth || "";
  el.education.value = state.profile.education || "";
  el.institution.value = state.profile.institution || "";
  el.graduation.value = state.profile.graduation || "";
  el.phone.value = state.profile.phone || "";
  el.email.value = state.profile.email || "";
  el.addressProfile.value = state.profile.address || "";

  // Letter Info
  el.place.value = state.letter.place || "";
  el.date.value = state.letter.date || "";
  el.subject.value = state.letter.subject || "";
  el.hospital.value = state.letter.hospitalName || "";
  el.address.value = state.letter.hospitalAddress || "";
  el.position.value = state.letter.position || "";

  // Modular Texts
  el.salutation.value = state.letter.salutation || "";
  el.openingText.value = state.letter.openingParagraph || "";
  el.profileIntroText.value = state.letter.profileIntro || "";
  el.bodyText.value = state.letter.bodyParagraph || "";
  el.attachmentIntroText.value = state.letter.attachmentIntro || "";
  el.closingText.value = state.letter.closingParagraph || "";
  el.closingGreeting.value = state.letter.closingGreeting || "";

  renderAttachmentsEditor();
  renderPhoto();
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem("nurse_letter_state", JSON.stringify(state));
}

// Render uploaded Photo or fallback placeholder
function renderPhoto() {
  if (state.photo) {
    const imgHtml = `<img src="${state.photo}" alt="Pasfoto Formal 3x4">`;
    el.previewPhoto.innerHTML = imgHtml;
    el.photoUploadPreview.innerHTML = imgHtml;
    el.previewPhoto.style.border = "none";
  } else {
    const imgHtml = `<img src="image.png" alt="Pasfoto Formal 3x4">`;
    el.previewPhoto.innerHTML = imgHtml;
    el.photoUploadPreview.innerHTML = imgHtml;
    el.previewPhoto.style.border = "none";
  }
}

// Render Attachments inside Left Panel Editor
function renderAttachmentsEditor() {
  el.attachmentListEditor.innerHTML = "";
  state.attachments.forEach((attach, index) => {
    const li = document.createElement("li");
    li.className = "attachment-item";
    li.innerHTML = `
      <input type="text" class="attachment-text" value="${attach}" data-index="${index}">
      <button class="btn-icon-only btn-delete-attachment" data-index="${index}" title="Hapus">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    `;
    el.attachmentListEditor.appendChild(li);
  });

  // Event handlers for dynamic checklist
  el.attachmentListEditor.querySelectorAll(".attachment-text").forEach(input => {
    input.addEventListener("input", (e) => {
      const idx = parseInt(e.target.getAttribute("data-index"), 10);
      state.attachments[idx] = e.target.value;
      saveState();
      updatePreview();
    });
  });

  el.attachmentListEditor.querySelectorAll(".btn-delete-attachment").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const button = e.currentTarget;
      const idx = parseInt(button.getAttribute("data-index"), 10);
      state.attachments.splice(idx, 1);
      saveState();
      populateFormFields();
      updatePreview();
    });
  });
}

// Update the live A4 preview panel
function updatePreview() {
  // Top Header Area
  el.previewPlace.innerText = state.letter.place || "[Kota]";
  el.previewDate.innerText = formatDateId(state.letter.date);
  el.previewSubject.innerText = state.letter.subject || "Lamaran Pekerjaan.";
  el.previewHospitalName.innerText = state.letter.hospitalName || "[HRD / Penerima]";
  el.previewHospitalAddress.innerText = state.letter.hospitalAddress || "[Alamat]";
  
  // Salutation and Opening Paragraph
  el.previewSalutation.innerText = state.letter.salutation || "";
  el.previewOpeningP.innerText = state.letter.openingParagraph || "";

  // Profile Intro and Table
  el.previewProfileIntro.innerText = state.letter.profileIntro || "";
  el.previewName.innerText = state.profile.name || "[Nama]";
  el.previewBirth.innerText = state.profile.birth || "[Tempat, Tanggal Lahir]";
  el.previewEducation.innerText = state.profile.education || "[Pendidikan]";
  el.previewInstitution.innerText = state.profile.institution || "[Asal Institusi]";
  el.previewGraduation.innerText = state.profile.graduation || "[Tahun Lulus]";
  el.previewAddressProfile.innerText = state.profile.address || "[Alamat]";
  el.previewPhone.innerText = state.profile.phone || "[Telepon]";
  el.previewEmail.innerText = state.profile.email || "[Email]";

  // Middle Body Paragraph (Handle multiple paragraphs separated by newlines)
  const bodyText = state.letter.bodyParagraph || "";
  const paragraphs = bodyText.split("\n").filter(p => p.trim() !== "");
  el.previewBodyParagraph.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join("");

  // Attachment Intro
  el.previewAttachmentIntro.innerText = state.letter.attachmentIntro || "";

  // Render Attachments list
  el.previewAttachmentList.innerHTML = "";
  state.attachments.forEach(attach => {
    const li = document.createElement("li");
    li.innerText = attach;
    el.previewAttachmentList.appendChild(li);
  });

  // Closing Paragraph
  el.previewClosingParagraph.innerText = state.letter.closingParagraph || "";

  // Signature Block
  el.previewClosingGreeting.innerText = state.letter.closingGreeting || "";
  el.previewSignatureName.innerText = state.profile.name || "[Nama]";
}

// Bind event listeners to DOM
function bindEvents() {
  // Profile Inputs Event Listeners
  const bindProfileInput = (domId, stateKey) => {
    el[domId].addEventListener("input", (e) => {
      state.profile[stateKey] = e.target.value;
      saveState();
      updatePreview();
    });
  };

  bindProfileInput("name", "name");
  bindProfileInput("birth", "birth");
  bindProfileInput("education", "education");
  bindProfileInput("institution", "institution");
  bindProfileInput("graduation", "graduation");
  bindProfileInput("phone", "phone");
  bindProfileInput("email", "email");
  bindProfileInput("addressProfile", "address");

  // Letter Metadata Event Listeners
  const bindLetterInput = (domId, stateKey) => {
    el[domId].addEventListener("input", (e) => {
      state.letter[stateKey] = e.target.value;
      saveState();
      updatePreview();
    });
  };

  bindLetterInput("place", "place");
  bindLetterInput("date", "date");
  bindLetterInput("subject", "subject");
  bindLetterInput("hospital", "hospitalName");
  bindLetterInput("address", "hospitalAddress");
  bindLetterInput("position", "position");

  // Modular Paragraph Event Listeners
  bindLetterInput("salutation", "salutation");
  bindLetterInput("openingText", "openingParagraph");
  bindLetterInput("profileIntroText", "profileIntro");
  bindLetterInput("bodyText", "bodyParagraph");
  bindLetterInput("attachmentIntroText", "attachmentIntro");
  bindLetterInput("closingText", "closingParagraph");
  bindLetterInput("closingGreeting", "closingGreeting");

  // File Upload listener
  el.photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(evt) {
        state.photo = evt.target.result;
        saveState();
        renderPhoto();
      };
      reader.readAsDataURL(file);
    }
  });

  // Photo delete button listener
  el.btnRemovePhoto.addEventListener("click", () => {
    state.photo = "";
    el.photoInput.value = "";
    saveState();
    renderPhoto();
  });

  // Attachment dynamic adders
  el.btnAddAttachment.addEventListener("click", addAttachmentItem);
  el.newAttachment.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addAttachmentItem();
    }
  });

  // Main Action buttons listeners
  el.btnPrint.addEventListener("click", () => {
    window.print();
  });

  el.btnCopy.addEventListener("click", copyLetterToClipboard);

  const handleReset = () => {
    if (confirm("Apakah Anda yakin ingin mengatur ulang data kembali ke default? Semua perubahan manual akan dihapus.")) {
      localStorage.removeItem("nurse_letter_state");
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      el.photoInput.value = "";
      populateFormFields();
      updatePreview();
    }
  };

  el.btnResetTop.addEventListener("click", handleReset);
  el.btnResetBottom.addEventListener("click", handleReset);
}

// Add an item to attachment checklist
function addAttachmentItem() {
  const value = el.newAttachment.value.trim();
  if (value) {
    state.attachments.push(value);
    el.newAttachment.value = "";
    saveState();
    populateFormFields();
    updatePreview();
  }
}

// Copy modular text to clipboard
function copyLetterToClipboard() {
  const place = state.letter.place || "[Kota]";
  const dateFormatted = formatDateId(state.letter.date);
  const subject = state.letter.subject || "Lamaran Pekerjaan.";
  const hospital = state.letter.hospitalName || "[Nama HRD / Rumah Sakit]";
  const address = state.letter.hospitalAddress || "[Alamat]";
  const salutation = state.letter.salutation || "";
  const opening = state.letter.openingParagraph || "";
  const profileIntro = state.letter.profileIntro || "";
  
  // Profile
  const pName = state.profile.name || "";
  const pBirth = state.profile.birth || "";
  const pEdu = state.profile.education || "";
  const pInst = state.profile.institution || "";
  const pGrad = state.profile.graduation || "";
  const pAddr = state.profile.address || "";
  const pPhone = state.profile.phone || "";
  const pEmail = state.profile.email || "";
  
  const bodyText = state.letter.bodyParagraph || "";
  const attachmentIntro = state.letter.attachmentIntro || "";
  const closingText = state.letter.closingParagraph || "";
  const closingGreeting = state.letter.closingGreeting || "";

  let attachmentsBlock = "";
  state.attachments.forEach((attach, index) => {
    attachmentsBlock += `${index + 1}. ${attach}\n`;
  });

  const letterText = `${place}, ${dateFormatted}

Perihal : ${subject}

Kepada Yth.
${hospital}
di ${address}

${salutation}

${opening}

${profileIntro}

Nama                      : ${pName}
Tempat/Tanggal Lahir      : ${pBirth}
Pendidikan Terakhir       : ${pEdu}
Asal Institusi            : ${pInst}
Tahun Lulus               : ${pGrad}
Alamat                    : ${pAddr}
Nomor Telepon             : ${pPhone}
Email                     : ${pEmail}

${bodyText}

${attachmentIntro}
${attachmentsBlock}
${closingText}

${closingGreeting}


( ${pName} )`;

  navigator.clipboard.writeText(letterText)
    .then(() => {
      alert("Teks surat lamaran berhasil disalin ke clipboard!");
    })
    .catch(err => {
      console.error("Gagal menyalin teks: ", err);
      alert("Gagal menyalin teks ke clipboard. Silakan salin secara manual.");
    });
}

// Initial Launch
window.addEventListener("DOMContentLoaded", initApp);
