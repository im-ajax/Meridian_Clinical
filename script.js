let steps = [
  "Collected",
  "Received at lab",
  "Processing",
  "Report ready"
];

let guides = [
  {
    name: "Lipid Panel (Cholesterol)",
    fasting: "10–12 hours overnight fasting required. Plain water is permitted.",
    timing: "06:30 AM – 09:30 AM before breakfast.",
    notes: "Avoid alcohol and heavy meals for 24 hours prior to sample collection. Continue prescribed medication unless advised otherwise."
  },
  {
    name: "Complete Blood Count (CBC)",
    fasting: "No fasting is needed for this test.",
    timing: "Any time of the day.",
    notes: "Drink water as usual. Tell the collector if you take blood thinners."
  },
  {
    name: "HbA1c (Glycated Hemoglobin)",
    fasting: "No fasting is needed for this test.",
    timing: "Any time of the day.",
    notes: "This test shows the average blood sugar of the last 2–3 months."
  },
  {
    name: "Thyroid Profile (TSH, T3, T4)",
    fasting: "No fasting is needed for this test.",
    timing: "Morning is preferred, 07:00 AM – 10:00 AM.",
    notes: "Ask your doctor when to take your thyroid medicine on the test day."
  },
  {
    name: "Fasting Blood Glucose",
    fasting: "8–10 hours overnight fasting required. Plain water is permitted.",
    timing: "06:30 AM – 09:00 AM before breakfast.",
    notes: "Do not drink tea, coffee or juice before the sample is taken."
  },
  {
    name: "Urine Culture & Sensitivity",
    fasting: "No fasting is needed for this test.",
    timing: "First urine of the morning is preferred.",
    notes: "Use the clean cup given by the collector. Tell us if you take antibiotics."
  }
];

let orders = [
  {
    id: "SMP-2026-8412",
    patient: "Ayesha Rahman",
    tests: "Complete Blood Count (CBC), HbA1c, Lipid Panel",
    address: "House 42, Dhanmondi",
    fasting: "Fasting",
    timeSlot: "07:30 – 08:30",
    status: "Processing",
    collector: "Mahmud Hasan",
    otp: "4829",
    otpStatus: "Verified",
    totalPrice: 115,
    homeCharge: 10,
    reportName: "none",
    visitNumber: 2,
    stepTimes: [
      "Dec 02 · 08:12 AM",
      "Dec 02 · 09:40 AM",
      "In analyzer · Est. 24 hrs",
      "Pending lab sign-off"
    ]
  },
  {
    id: "SMP-2026-8415",
    patient: "Abdul Karim",
    tests: "Executive Health Panel",
    address: "House 118, Mirpur 10",
    fasting: "Fasting",
    timeSlot: "09:00 – 10:00",
    status: "Pending",
    collector: "Unassigned",
    otp: "7351",
    otpStatus: "Not verified",
    totalPrice: 143,
    homeCharge: 10,
    reportName: "none",
    visitNumber: 5,
    stepTimes: [
      "Waiting",
      "Waiting",
      "Waiting",
      "Waiting"
    ]
  },
  {
    id: "SMP-2026-8416",
    patient: "Nusrat Jahan",
    tests: "Thyroid TSH, Vitamin D",
    address: "House 9, Uttara",
    fasting: "Non-fasting",
    timeSlot: "10:30 – 11:30",
    status: "Pending",
    collector: "Unassigned",
    otp: "2064",
    otpStatus: "Not verified",
    totalPrice: 82,
    homeCharge: 10,
    reportName: "none",
    visitNumber: 6,
    stepTimes: [
      "Waiting",
      "Waiting",
      "Waiting",
      "Waiting"
    ]
  },
  {
    id: "SMP-2026-8409",
    patient: "Rafiqul Islam",
    tests: "Renal Function, Glucose",
    address: "House 305, Mohammadpur",
    fasting: "Fasting",
    timeSlot: "07:00 – 08:00",
    status: "Collected",
    collector: "Priya Saha",
    otp: "6120",
    otpStatus: "Verified",
    totalPrice: 58,
    homeCharge: 10,
    reportName: "none",
    visitNumber: "none",
    stepTimes: [
      "Done",
      "Waiting",
      "Waiting",
      "Waiting"
    ]
  },
  {
    id: "SMP-2026-8404",
    patient: "Farzana Akter",
    tests: "Liver Panel, CRP",
    address: "House 77, Banani",
    fasting: "Non-fasting",
    timeSlot: "Yesterday · 16:00",
    status: "Processing",
    collector: "Mahmud Hasan",
    otp: "9417",
    otpStatus: "Verified",
    totalPrice: 71,
    homeCharge: 10,
    reportName: "none",
    visitNumber: "none",
    stepTimes: [
      "Done",
      "Done",
      "In analyzer",
      "Waiting"
    ]
  },
  {
    id: "SMP-2026-8398",
    patient: "Sharmin Sultana",
    tests: "Complete Blood Count (CBC)",
    address: "House 12, Khilgaon",
    fasting: "Non-fasting",
    timeSlot: "Yesterday · 11:00",
    status: "Report ready",
    collector: "Priya Saha",
    otp: "3588",
    otpStatus: "Verified",
    totalPrice: 42,
    homeCharge: 10,
    reportName: "report-8398.pdf",
    visitNumber: "none",
    stepTimes: [
      "Done",
      "Done",
      "Done",
      "Done"
    ]
  },
  {
    id: "SMP-2026-8420",
    patient: "",
    tests: "",
    address: "",
    fasting: "",
    timeSlot: "",
    status: "Empty",
    collector: "Unassigned",
    otp: "",
    otpStatus: "Not verified",
    totalPrice: 0,
    homeCharge: 0,
    reportName: "none",
    visitNumber: 7,
    stepTimes: [
      "Waiting",
      "Waiting",
      "Waiting",
      "Waiting"
    ]
  }
];

let visits = [
  {
    id: "SMP-2026-8418",
    patient: "Abdul Karim",
    address: "House 118, Mirpur 10",
    fasting: "Fasting required",
    timeSlot: "08:30 – 09:30",
    status: "On the way",
    otp: "3056",
    orderNumber: "none"
  },
  {
    id: "SMP-2026-8419",
    patient: "Nusrat Jahan",
    address: "House 9, Uttara",
    fasting: "Non-fasting",
    timeSlot: "10:30 – 11:30",
    status: "Assigned",
    otp: "8172",
    orderNumber: "none"
  },
  {
    id: "SMP-2026-8412",
    patient: "Ayesha Rahman",
    address: "House 42, Dhanmondi",
    fasting: "Fasting required",
    timeSlot: "07:30 – 08:30",
    status: "Collected",
    otp: "4829",
    orderNumber: 0
  },
  {
    id: "SMP-2026-8411",
    patient: "Rafiqul Islam",
    address: "House 305, Mohammadpur",
    fasting: "Fasting required",
    timeSlot: "07:00 – 08:00",
    status: "Collected",
    otp: "5530",
    orderNumber: "none"
  },
  {
    id: "SMP-2026-8407",
    patient: "Jahangir Alam",
    address: "House 88, Bashundhara",
    fasting: "Fasting required",
    timeSlot: "06:30 – 07:30",
    status: "Failed",
    otp: "1946",
    orderNumber: "none"
  },
  {
    id: "SMP-2026-8415",
    patient: "Abdul Karim",
    address: "House 118, Mirpur 10",
    fasting: "Fasting",
    timeSlot: "09:00 – 10:00",
    status: "Not started",
    otp: "7351",
    orderNumber: 1
  },
  {
    id: "SMP-2026-8416",
    patient: "Nusrat Jahan",
    address: "House 9, Uttara",
    fasting: "Non-fasting",
    timeSlot: "10:30 – 11:30",
    status: "Not started",
    otp: "2064",
    orderNumber: 2
  },
  {
    id: "SMP-2026-8420",
    patient: "",
    address: "",
    fasting: "",
    timeSlot: "",
    status: "Not started",
    otp: "",
    orderNumber: 6
  }
];

let reports = [
  {
    id: "SMP-2026-7910",
    patient: "Ayesha Rahman",
    tests: "Thyroid TSH, Vitamin D",
    totalPrice: 82,
    homeCharge: 10,
    reportLink: "none"
  },
  {
    id: "SMP-2026-7642",
    patient: "Tanvir Rahman",
    tests: "Executive Health Panel",
    totalPrice: 156,
    homeCharge: 10,
    reportLink: "none"
  },
  {
    id: "SMP-2026-7315",
    patient: "Maisha Rahman",
    tests: "Complete Blood Count (CBC)",
    totalPrice: 42,
    homeCharge: 10,
    reportLink: "none"
  },
  {
    id: "SMP-2026-6801",
    patient: "Ayesha Rahman",
    tests: "Fasting Glucose, Lipid Panel",
    totalPrice: 63,
    homeCharge: 10,
    reportLink: "none"
  },
  {
    id: "",
    patient: "",
    tests: "",
    totalPrice: 0,
    homeCharge: 0,
    reportLink: "none"
  },
  {
    id: "",
    patient: "",
    tests: "",
    totalPrice: 0,
    homeCharge: 0,
    reportLink: "none"
  }
];

let chosenOrder = 0;
let chosenVisit = 0;
let trackedOrder = 0;

let testsPrice = 101;
let homeCharge = 10;
let noticeFor = "";

let waitingSamples = 1;

function show(id) {
  document.getElementById(id).style.display = "";
}

function hide(id) {
  document.getElementById(id).style.display = "none";
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

function setBadge(id, status) {
  document.getElementById(id).textContent = status;
  document.getElementById(id).className = "badge " + status.toLowerCase();
}

function money(number) {
  return number.toFixed(2) + " Taka";
}

function now() {
  return new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}

function niceDate(date) {
  if (date === "") {
    return "No date";
  }
  return new Date(date + "T00:00").toLocaleString("en-US", { dateStyle: "medium" });
}

let timer = 0;

function showMessage(text) {
  setText("message", text);
  show("message");
  clearTimeout(timer);
  timer = setTimeout(function () {
    hide("message");
  }, 3000);
}

function countStatus(list, status) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].status === status) {
      count++;
    }
  }
  return count;
}

function chooseRow(tableId, number) {
  let rows = document.querySelectorAll("#" + tableId + " tr");
  for (let i = 0; i < rows.length; i++) {
    rows[i].classList.remove("chosen");
  }
  rows[number].classList.add("chosen");
}

function filterTable(tableId, word) {
  let rows = document.querySelectorAll("#" + tableId + " tr");
  for (let i = 0; i < rows.length; i++) {
    let text = rows[i].textContent.toLowerCase();
    if (text.includes(word.toLowerCase())) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}

function addRow(tableId, texts) {
  let row = document.createElement("tr");
  for (let i = 0; i < texts.length; i++) {
    let cell = document.createElement("td");
    cell.textContent = texts[i];
    row.appendChild(cell);
  }
  document.getElementById(tableId).appendChild(row);
}

function colourSteps(name, total, current) {
  for (let i = 0; i < total; i++) {
    let step = document.getElementById(name + i);
    step.classList.remove("soft", "strong");
    if (i < current) {
      step.classList.add("soft");
    }
    if (i === current) {
      step.classList.add("strong");
    }
  }
}

let menuLinks = document.querySelectorAll(".menu-button");

for (let i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    openPage(menuLinks[i].getAttribute("data-page"));

    for (let j = 0; j < menuLinks.length; j++) {
      menuLinks[j].classList.remove("active");
    }
    menuLinks[i].classList.add("active");
  });
}

function openPage(pageId) {
  let pages = document.querySelectorAll(".page");
  for (let i = 0; i < pages.length; i++) {
    pages[i].style.display = "none";
  }
  show(pageId);

  document.getElementById("patient-chat").scrollTop = 9999;
  document.getElementById("lab-chat").scrollTop = 9999;
  document.getElementById("collector-chat").scrollTop = 9999;
}

function openRole(role) {
  hide("menu-guest");
  hide("menu-patient");
  hide("menu-lab");
  hide("menu-collector");
  hide("menu-admin");
  show("menu-" + role);

  hide("notice");
  if (noticeFor.includes(role)) {
    show("notice");
  }

  document.getElementById("first-" + role).click();
}

let tabs = document.querySelectorAll(".tab input");

for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("change", function () {
    filterTable(tabs[i].name, tabs[i].value);
  });
}

let openSignIn = document.getElementById("open-signin");
openSignIn.addEventListener("click", function () {
  show("signin-popup");
});

let signInForm = document.getElementById("signin-form");
signInForm.addEventListener("submit", function (event) {
  event.preventDefault();
  hide("signin-popup");
  openRole(document.getElementById("signin-role").value);
});

let signOutButtons = document.querySelectorAll(".sign-out");

for (let i = 0; i < signOutButtons.length; i++) {
  signOutButtons[i].addEventListener("click", function () {
    openRole("guest");
  });
}

let cancelButtons = document.querySelectorAll(".cancel");

for (let i = 0; i < cancelButtons.length; i++) {
  cancelButtons[i].addEventListener("click", function () {
    hide("signin-popup");
    hide("account-popup");
    hide("family-popup");
    hide("tests-popup");
    hide("prep-popup");
    hide("slot-popup");
    hide("category-popup");
  });
}

let openAccount = document.getElementById("open-account");
openAccount.addEventListener("click", function () {
  show("account-popup");
});

let accountForm = document.getElementById("account-form");
accountForm.addEventListener("submit", function (event) {
  event.preventDefault();
  hide("account-popup");
  if (document.getElementById("new-account-name").textContent !== "") {
    showMessage("You already sent a request. Please wait for the admin.");
    return;
  }

  setText("new-account-name", document.getElementById("account-name").value);
  setText("new-account-email", document.getElementById("account-email").value);
  setText("new-account-role", document.getElementById("account-role").value);
  document.getElementById("new-account").classList.remove("hidden");
  updateAccounts();
  showMessage("Request sent. The admin will approve your account.");
});

let closeNotice = document.getElementById("close-notice");
closeNotice.addEventListener("click", function () {
  hide("notice");
});

let guestSearch = document.getElementById("guest-search");
guestSearch.addEventListener("input", function () {
  filterTable("guest-table", guestSearch.value);
});

let testRows = document.querySelectorAll("#guest-table tr");

for (let i = 0; i < testRows.length; i++) {
  testRows[i].addEventListener("click", function () {
    chooseRow("guest-table", i);
    setText("guide-name", guides[i].name);
    setText("guide-fasting", guides[i].fasting);
    setText("guide-timing", guides[i].timing);
    setText("guide-notes", guides[i].notes);
  });
}

let contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  contactForm.reset();
  showMessage("Thank you! We will reply to your email soon.");
});

let bookingForm = document.getElementById("booking-form");
bookingForm.addEventListener("change", updateSummary);

function updateSummary() {
  let person = document.querySelector("input[name='person']:checked").value;
  let lab = document.querySelector("input[name='lab']:checked").value;
  let slot = document.querySelector("input[name='slot']:checked").value;
  let date = document.getElementById("book-date").value;

  setText("sum-patient", person);
  setText("sum-lab", lab);
  setText("sum-date", niceDate(date) + " · " + slot);
  setText("sum-price", money(labPrice(lab)));
  setText("sum-charge", money(homeCharge));
  setText("sum-total", money(labPrice(lab) + homeCharge));
  setText("pay-button", "Pay " + money(labPrice(lab) + homeCharge) + " & confirm booking");

  setText("price-shapla", money(labPrice("Shapla PathLab")));
  setText("price-doyel", money(labPrice("Doyel Diagnostics")));
  setText("price-jonaki", money(labPrice("Jonaki Lab")));
  setText("price-shimul", money(labPrice("Shimul Clinical Lab")));
}

function labPrice(lab) {
  if (lab === "Shapla PathLab") {
    return testsPrice + 4;
  }
  if (lab === "Doyel Diagnostics") {
    return testsPrice + 17;
  }
  if (lab === "Jonaki Lab") {
    return testsPrice - 3;
  }
  return testsPrice;
}

let openFamily = document.getElementById("open-family");
openFamily.addEventListener("click", function () {
  show("family-popup");
});

let familyForm = document.getElementById("family-form");
familyForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("family-name").value;
  let relation = document.getElementById("family-relation").value;
  let age = document.getElementById("family-age").value;
  let gender = document.getElementById("family-gender").value;

  let box = document.createElement("label");
  box.className = "choice";
  box.textContent = name;

  let picture = document.createElement("img");
  picture.className = "avatar";
  picture.src = "images/person.svg";
  picture.alt = "";
  box.prepend(picture);

  let info = document.createElement("span");
  info.className = "small";
  info.textContent = relation + " · " + age + " yrs, " + gender;
  box.appendChild(info);

  let radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "person";
  radio.value = name + " (" + relation + ")";
  box.appendChild(radio);

  document.getElementById("family-list").appendChild(box);
  radio.checked = true;
  setText("family-count", document.querySelectorAll("#family-list label").length + " family profiles");
  updateSummary();

  familyForm.reset();
  hide("family-popup");
  showMessage(name + " was added to your family.");
});

let openTests = document.getElementById("open-tests");
openTests.addEventListener("click", function () {
  show("tests-popup");
});

let testsForm = document.getElementById("tests-form");
testsForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let boxes = document.querySelectorAll("#tests-form input");
  let names = [];
  let total = 0;

  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      names.push(boxes[i].value);
      total = total + Number(boxes[i].getAttribute("data-price"));
    }
  }

  if (names.length === 0) {
    showMessage("Please choose at least one test.");
    return;
  }

  let fastingTexts = document.querySelectorAll(".fasting-text");
  for (let i = 0; i < fastingTexts.length; i++) {
    fastingTexts[i].textContent = fastingRule();
  }

  testsPrice = total;
  setText("chosen-text", names.join(", "));
  setText("sum-tests", names.join(", "));
  hide("tests-popup");
  updateSummary();
});

function fastingRule() {
  if (document.getElementById("check-lipid").checked || document.getElementById("check-executive").checked) {
    return "10–12 hr fasting required";
  }
  if (document.getElementById("check-glucose").checked || document.getElementById("check-basic").checked) {
    return "8–10 hr fasting required";
  }
  return "No fasting required";
}

let openPrep = document.getElementById("open-prep");
openPrep.addEventListener("click", function () {
  setText("prep-tests", document.getElementById("chosen-text").textContent);
  setText("prep-fasting", document.querySelector(".fasting-text").textContent);
  show("prep-popup");
});

let prescriptionFile = document.getElementById("prescription-file");
prescriptionFile.addEventListener("change", function () {
  let file = prescriptionFile.files[0];
  if (file === undefined) {
    return;
  }
  if (file.size > 5000000) {
    showMessage("The file is bigger than 5 MB.");
    setText("prescription-name", "PDF or image, max 5 MB");
  } else {
    setText("prescription-name", "Attached: " + file.name);
  }
});

let payButton = document.getElementById("pay-button");
payButton.addEventListener("click", function () {
  let order = orders[6];
  let address = document.getElementById("book-address").value;
  let lab = document.getElementById("sum-lab").textContent;
  let fasting = document.querySelector(".fasting-text").textContent;

  if (order.status !== "Empty") {
    showMessage("This demo can take one new booking. Refresh the page to book again.");
    return;
  }
  if (address === "" || document.getElementById("book-date").value === "") {
    showMessage("Please fill in the address and the date.");
    return;
  }

  order.patient = document.getElementById("sum-patient").textContent;
  order.tests = document.getElementById("chosen-text").textContent;
  order.address = address;
  order.fasting = fasting;
  order.timeSlot = document.getElementById("sum-date").textContent;
  order.totalPrice = labPrice(lab) + homeCharge;
  order.homeCharge = homeCharge;
  order.otp = String(Math.floor(1000 + Math.random() * 9000));

  if (lab === "Shapla PathLab") {
    sendToLab(order);
  } else {
    order.status = "Booked";
  }

  setText("new-sample-lab", lab);
  setText("admin-bookings", "1,285");
  showTracker(6);
  document.getElementById("track-input").value = order.id;
  document.getElementById("tracker-link").click();
  showMessage("Payment done (demo). Your OTP is " + order.otp);
});

function sendToLab(order) {
  setText("order-patient-6", order.patient);
  setText("order-tests-6", order.tests);
  setText("order-slot-6", order.timeSlot);
  setText("invoice-patient-6", order.patient);
  setText("invoice-price-6", money(order.totalPrice));
  document.getElementById("order-row-6").classList.remove("hidden");
  document.getElementById("invoice-row-6").classList.remove("hidden");
  setOrderStatus(6, "Pending");
}

let trackForm = document.getElementById("track-form");
trackForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let id = document.getElementById("track-input").value.toUpperCase();

  if (id === "SMP-2026-8412") {
    showTracker(0);
  } else if (id === "SMP-2026-8420" && orders[6].status !== "Empty") {
    showTracker(6);
  } else {
    showMessage("No active sample of your family has this ID.");
  }
});

function showTracker(number) {
  let order = orders[number];
  let lab = "Shapla PathLab";
  if (number === 6) {
    lab = document.getElementById("new-sample-lab").textContent;
  }
  trackedOrder = number;

  setText("track-id", order.id);
  setBadge("track-badge", order.status);
  setText("track-title", order.patient + " · " + order.tests);
  setText("track-info", lab + " · Collector: " + order.collector + " · OTP " + order.otp + " " + order.otpStatus);
  setText("track-time-0", order.stepTimes[0]);
  setText("track-time-1", order.stepTimes[1]);
  setText("track-time-2", order.stepTimes[2]);
  setText("track-time-3", order.stepTimes[3]);
  colourSteps("track-step-", 4, steps.indexOf(order.status));
}

let orderSearch = document.getElementById("order-search");
orderSearch.addEventListener("input", function () {
  filterTable("orders-table", orderSearch.value);
});

let orderRows = document.querySelectorAll("#orders-table tr");

for (let i = 0; i < orderRows.length; i++) {
  orderRows[i].addEventListener("click", function () {
    showOrder(i);
  });
}

function showOrder(number) {
  let order = orders[number];
  chosenOrder = number;
  chooseRow("orders-table", number);

  setText("order-id", order.id);
  setBadge("order-badge", order.status);
  setText("order-name", order.patient);
  setText("order-info", order.address + " · " + order.fasting + " · Slot " + order.timeSlot + " · " + money(order.totalPrice) + " Paid");
  setText("order-tests", order.tests + " · Est. delivery 24 hrs");
  setText("current-collector", order.collector);
  if (order.collector !== "Unassigned") {
    setText("current-collector", order.collector + " (OTP " + order.otp + " · " + order.otpStatus + ")");
  }
  document.getElementById("order-collector").value = "current";
  colourSteps("stage-", 4, steps.indexOf(order.status));

  if (order.status === "Pending") {
    show("approve-button");
  } else {
    hide("approve-button");
  }

  if (order.reportName === "none") {
    setText("report-note", "No report PDF attached yet. Uploading marks stage as Report ready.");
  } else {
    setText("report-note", "Attached: " + order.reportName);
  }
}

function setOrderStatus(number, status) {
  let order = orders[number];
  let step = steps.indexOf(status);

  order.status = status;
  if (step >= 0) {
    order.stepTimes[step] = now();
  }
  setBadge("order-status-" + number, status);
  setText("order-collector-" + number, order.collector);
  showOrder(number);

  if (number === trackedOrder) {
    showTracker(number);
  }
  updateNumbers();
}

let orderCollector = document.getElementById("order-collector");
orderCollector.addEventListener("change", function () {
  if (orders[chosenOrder].status === "Pending") {
    orders[chosenOrder].collector = orderCollector.value;
    setText("order-collector-" + chosenOrder, orderCollector.value);
  } else {
    showMessage("The collector cannot be changed after approval.");
  }
  showOrder(chosenOrder);
});

let approveButton = document.getElementById("approve-button");
approveButton.addEventListener("click", function () {
  let order = orders[chosenOrder];
  if (order.collector === "Unassigned") {
    showMessage("Please choose a collector first.");
    return;
  }

  if (order.collector === "Mahmud Hasan") {
    let number = order.visitNumber;
    let visit = visits[number];
    visit.patient = order.patient;
    visit.address = order.address;
    visit.fasting = order.fasting;
    visit.timeSlot = order.timeSlot;
    visit.otp = order.otp;
    setText("visit-patient-" + number, order.patient);
    setText("visit-address-" + number, order.address + " · " + order.fasting);
    setText("visit-note-" + number, "New visit");
    setText("visit-slot-" + number, order.timeSlot);
    document.getElementById("visit-row-" + number).classList.remove("hidden");
    setVisitStatus(number, "Assigned");
  }
  setOrderStatus(chosenOrder, "Approved");
  showMessage("Approved. " + order.collector + " will collect the sample.");
});

let stage0 = document.getElementById("stage-0");
stage0.addEventListener("click", function () {
  changeStage(0);
});

let stage1 = document.getElementById("stage-1");
stage1.addEventListener("click", function () {
  changeStage(1);
});

let stage2 = document.getElementById("stage-2");
stage2.addEventListener("click", function () {
  changeStage(2);
});

let stage3 = document.getElementById("stage-3");
stage3.addEventListener("click", function () {
  changeStage(3);
});

function changeStage(step) {
  let order = orders[chosenOrder];
  if (order.status === "Pending") {
    showMessage("Please approve this request first.");
  } else if (step === 3 && order.reportName === "none") {
    showMessage("Please upload the test report first.");
  } else {
    setOrderStatus(chosenOrder, steps[step]);
    showMessage("Stage changed to " + steps[step]);
  }
}

let openSlot = document.getElementById("open-slot");
openSlot.addEventListener("click", function () {
  if (orders[chosenOrder].status === "Pending") {
    show("slot-popup");
  } else {
    showMessage("Only a pending order can be rescheduled.");
  }
});

let slotForm = document.getElementById("slot-form");
slotForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let newTime = niceDate(document.getElementById("new-date").value) + " · " + document.getElementById("new-slot").value;
  orders[chosenOrder].timeSlot = newTime;
  setText("order-slot-" + chosenOrder, newTime);
  showOrder(chosenOrder);
  hide("slot-popup");
  showMessage("The new time is saved.");
});

let reportFile = document.getElementById("report-file");
reportFile.addEventListener("change", function () {
  let order = orders[chosenOrder];
  let file = reportFile.files[0];

  if (file === undefined) {
    return;
  }
  reportFile.value = "";
  if (steps.indexOf(order.status) < 1) {
    showMessage("The sample has not reached the lab yet.");
    return;
  }
  order.reportName = file.name;
  setOrderStatus(chosenOrder, "Report ready");
  setText("invoice-report-" + chosenOrder, "Report ready");
  showMessage("Report uploaded. The patient can see it now.");

  if (chosenOrder === 0) {
    addReport(4, order, file);
  }
  if (chosenOrder === 6) {
    addReport(5, order, file);
  }
});

function addReport(number, order, file) {
  reports[number].id = order.id;
  reports[number].patient = order.patient;
  reports[number].tests = order.tests;
  reports[number].totalPrice = order.totalPrice;
  reports[number].homeCharge = order.homeCharge;
  reports[number].reportLink = URL.createObjectURL(file);

  setText("report-id-" + number, order.id);
  setText("report-date-" + number, now());
  setText("report-patient-" + number, order.patient);
  setText("report-tests-" + number, order.tests);
  document.getElementById("report-row-" + number).classList.remove("hidden");
  setText("tab-reports", document.querySelectorAll("#history-table tr:not(.hidden)").length);
}

function updateNumbers() {
  let pending = countStatus(orders, "Pending");
  let approved = countStatus(orders, "Approved");
  let collected = countStatus(orders, "Collected");
  let received = countStatus(orders, "Received at lab");
  let processing = countStatus(orders, "Processing");
  let ready = countStatus(orders, "Report ready");

  setText("tab-orders", pending + approved + collected + received + processing + ready);
  setText("tab-pending", pending);
  setText("tab-collected", collected);
  setText("tab-processing", processing);
  setText("tab-ready", ready);

  setText("stat-pending", 2 + pending);
  setText("stat-transit", 6 + approved + collected);
  setText("stat-processing", 3 + received + processing);
  setText("stat-ready", 18 + ready);

  let total = visits.length - countStatus(visits, "Not started");
  setText("visit-total", total);
  setText("visit-way", countStatus(visits, "On the way"));
  setText("visit-collected", countStatus(visits, "Collected"));
  setText("visit-failed", countStatus(visits, "Failed"));
  setText("tab-visits", total);
  setText("tab-assigned", countStatus(visits, "Assigned"));
  setText("tab-way", countStatus(visits, "On the way"));
  setText("tab-taken", countStatus(visits, "Collected"));
  setText("tab-failed", countStatus(visits, "Failed"));
  setText("visit-collected-note", waitingSamples + " pending lab handover");
  if (countStatus(visits, "On the way") === 0) {
    setText("visit-way-note", "No visit on the way");
  }
}

let profileForm = document.getElementById("profile-form");
profileForm.addEventListener("submit", function (event) {
  event.preventDefault();
  setText("lab-open-text", "Open · " + document.getElementById("lab-open").value);
  setText("shapla-hours", document.getElementById("lab-hours").value + " hrs");
  showMessage("Lab profile saved.");
});

let testForm = document.getElementById("test-form");
testForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("test-name").value;
  let category = document.getElementById("test-category").value;
  let hours = document.getElementById("test-hours").value + " hrs";
  let price = Number(document.getElementById("test-price").value);

  addRow("lab-tests-table", [name, category, hours, money(price)]);
  addRow("guest-table", [name + " · " + category, "Not required", hours, money(price)]);
  setText("tab-tests", document.querySelectorAll("#guest-table tr").length);

  testForm.reset();
  showMessage(name + " was added. Guests can see it now.");
});

let packageForm = document.getElementById("package-form");
packageForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let name = document.getElementById("package-name").value;
  let tests = document.getElementById("package-tests").value;
  let price = Number(document.getElementById("package-price").value);

  addRow("packages-table", [name + " (" + tests + ")", money(price)]);

  packageForm.reset();
  showMessage("New package added.");
});

let visitRows = document.querySelectorAll("#visits-table tr");

for (let i = 0; i < visitRows.length; i++) {
  visitRows[i].addEventListener("click", function () {
    showVisit(i);
  });
}

function showVisit(number) {
  let visit = visits[number];
  let visitSteps = ["Assigned", "On the way", "Collected"];
  chosenVisit = number;
  chooseRow("visits-table", number);

  setText("visit-id", visit.id);
  setBadge("visit-badge", visit.status);
  setText("visit-name", visit.patient);
  setText("visit-info", visit.address + " · " + visit.fasting + " · Slot " + visit.timeSlot);
  setText("tube-label", "Tube label: " + visit.id + " · Shapla PathLab");
  document.getElementById("otp-input").value = "";
  colourSteps("visit-step-", 3, visitSteps.indexOf(visit.status));
}

function setVisitStatus(number, status) {
  visits[number].status = status;
  setBadge("visit-status-" + number, status);
  showVisit(number);
  updateNumbers();
}

let assignedButton = document.getElementById("visit-step-0");
assignedButton.addEventListener("click", function () {
  changeVisit("Assigned");
});

let onTheWayButton = document.getElementById("visit-step-1");
onTheWayButton.addEventListener("click", function () {
  changeVisit("On the way");
});

let collectedButton = document.getElementById("visit-step-2");
collectedButton.addEventListener("click", function () {
  showMessage("Please verify the patient's OTP to collect.");
});

function changeVisit(status) {
  let visit = visits[chosenVisit];
  if (visit.status === "Collected" || visit.status === "Failed") {
    showMessage("This visit is already finished.");
  } else {
    setText("visit-way-note", "Next slot " + visit.timeSlot);
    setVisitStatus(chosenVisit, status);
  }
}

let otpForm = document.getElementById("otp-form");
otpForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let visit = visits[chosenVisit];
  let otp = document.getElementById("otp-input").value;

  if (visit.status === "Collected" || visit.status === "Failed") {
    showMessage("This visit is already finished.");
  } else if (otp !== visit.otp) {
    showMessage("Wrong OTP. (Demo help: the OTP is " + visit.otp + ")");
  } else {
    setText("visit-note-" + chosenVisit, "Ready for handover");
    waitingSamples++;
    setVisitStatus(chosenVisit, "Collected");
    if (visit.orderNumber !== "none") {
      orders[visit.orderNumber].otpStatus = "Verified";
      setOrderStatus(visit.orderNumber, "Collected");
    }
    showMessage("OTP matched. Sample collected.");
  }
});

let handOverButton = document.getElementById("handover-button");
handOverButton.addEventListener("click", function () {
  handOver(chosenVisit);
});

let handOverAllButton = document.getElementById("handover-all");
handOverAllButton.addEventListener("click", function () {
  for (let i = 0; i < visits.length; i++) {
    if (visits[i].status === "Collected") {
      handOver(i);
    }
  }
  showMessage("All collected samples are handed over.");
});

function handOver(number) {
  let visit = visits[number];
  let note = document.getElementById("visit-note-" + number).textContent;

  if (note === "Ready for handover") {
    setText("visit-note-" + number, "Handed over");
    waitingSamples--;
    updateNumbers();
    if (visit.orderNumber !== "none") {
      setOrderStatus(visit.orderNumber, "Received at lab");
    }
    showMessage("Sample handed over to the lab.");
  } else {
    showMessage("This sample is not ready for handover.");
  }
}

let failReason = document.getElementById("fail-reason");
failReason.addEventListener("change", function () {
  let visit = visits[chosenVisit];
  let reason = failReason.value;
  failReason.value = "";

  if (visit.status === "Collected" || visit.status === "Failed") {
    showMessage("This visit is already finished.");
  } else {
    setText("visit-note-" + chosenVisit, reason);
    setText("visit-failed-note", reason);
    setVisitStatus(chosenVisit, "Failed");
    if (visit.orderNumber !== "none") {
      setOrderStatus(visit.orderNumber, "Pending");
    }
    showMessage("Visit marked as failed: " + reason);
  }
});

let approveAccountButtons = document.querySelectorAll(".approve-account");

for (let i = 0; i < approveAccountButtons.length; i++) {
  approveAccountButtons[i].addEventListener("click", function () {
    approveAccountButtons[i].style.display = "none";
    setBadge("account-status-" + i, "Approved");
    show("account-active-" + i);
    updateAccounts();
    showMessage("The account is approved.");

    if (i === 0) {
      document.getElementById("shimul-row").classList.remove("hidden");
    }

    if (i === 1) {
      let option = document.createElement("option");
      option.textContent = "Sabbir Hossain";
      orderCollector.appendChild(option);
    }
  });
}

function updateAccounts() {
  let all = document.querySelectorAll("#accounts-table tr:not(.hidden)");
  let pending = document.querySelectorAll("#accounts-table tr:not(.hidden) .pending");
  setText("tab-accounts", all.length);
  setText("admin-pending", 1 + pending.length);
}

let categoryList = document.getElementById("category-list");
categoryList.addEventListener("change", countCategories);

function countCategories() {
  let active = document.querySelectorAll("#category-list input:checked");
  setText("admin-categories", active.length);
}

let openCategory = document.getElementById("open-category");
openCategory.addEventListener("click", function () {
  show("category-popup");
});

let categoryForm = document.getElementById("category-form");
categoryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let box = document.createElement("label");
  box.className = "category";
  box.textContent = document.getElementById("category-name").value;

  let checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.checked = true;
  box.appendChild(checkBox);

  categoryList.appendChild(box);
  countCategories();
  categoryForm.reset();
  hide("category-popup");
  showMessage("New category added.");
});

let rulesForm = document.getElementById("rules-form");
rulesForm.addEventListener("submit", function (event) {
  event.preventDefault();
  homeCharge = Number(document.getElementById("rule-charge").value);
  updateSummary();
  showMessage("Rules saved. New bookings will use them.");
});

let noticeForm = document.getElementById("notice-form");
noticeForm.addEventListener("submit", function (event) {
  event.preventDefault();
  noticeFor = document.getElementById("campaign-audience").value;
  setText("notice-title", document.getElementById("campaign-title").value);
  setText("notice-text", document.getElementById("campaign-text").value);
  setText("campaign-last", "Last notice sent " + now());
  showMessage("The notice is sent.");
});

function addMessage(boxId, name, text) {
  let box = document.getElementById(boxId);

  let title = document.createElement("span");
  title.className = "small";
  title.textContent = name + " · " + now();
  if (name === "Shapla PathLab") {
    title.className = "small primary-text";
  }
  box.appendChild(title);

  let line = document.createElement("p");
  line.textContent = text;
  box.appendChild(line);

  box.scrollTop = 9999;
}

let patientChatForm = document.getElementById("patient-chat-form");
patientChatForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let text = document.getElementById("patient-message").value;
  addMessage("patient-chat", "Ayesha Rahman", text);
  addMessage("lab-chat", "Ayesha Rahman (Patient)", text);
  addMessage("collector-chat", "Ayesha Rahman (Patient)", text);
  patientChatForm.reset();
});

let labChatForm = document.getElementById("lab-chat-form");
labChatForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let text = document.getElementById("lab-message").value;
  addMessage("patient-chat", "Shapla PathLab", text);
  addMessage("lab-chat", "Shapla PathLab", text);
  addMessage("collector-chat", "Shapla PathLab", text);
  labChatForm.reset();
});

let collectorChatForm = document.getElementById("collector-chat-form");
collectorChatForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let text = document.getElementById("collector-message").value;
  addMessage("patient-chat", "Mahmud Hasan (Collector)", text);
  addMessage("lab-chat", "Mahmud Hasan (Collector)", text);
  addMessage("collector-chat", "Mahmud Hasan (Collector)", text);
  collectorChatForm.reset();
});

function printPage(title, line1, line2, line3) {
  setText("print-title", title);
  setText("print-line-1", line1);
  setText("print-line-2", line2);
  setText("print-line-3", line3);
  window.print();
}

function printInvoice(item) {
  let testPrice = item.totalPrice - item.homeCharge;
  printPage(
    "Invoice " + item.id,
    "Patient: " + item.patient,
    item.tests + ": " + money(testPrice) + " + Home collection: " + money(item.homeCharge),
    "Total paid: " + money(item.totalPrice)
  );
}

let reportButtons = document.querySelectorAll(".report-button");

for (let i = 0; i < reportButtons.length; i++) {
  reportButtons[i].addEventListener("click", function () {
    let report = reports[i];
    if (report.reportLink === "none") {
      printPage("Report " + report.id, "Patient: " + report.patient, "Tests: " + report.tests, "Result: Normal (demo result)");
    } else {
      window.open(report.reportLink);
    }
  });
}

let invoiceButtons = document.querySelectorAll(".invoice-button");

for (let i = 0; i < invoiceButtons.length; i++) {
  invoiceButtons[i].addEventListener("click", function () {
    printInvoice(reports[i]);
  });
}

let orderInvoiceButtons = document.querySelectorAll(".order-invoice");

for (let i = 0; i < orderInvoiceButtons.length; i++) {
  orderInvoiceButtons[i].addEventListener("click", function () {
    printInvoice(orders[i]);
  });
}

let invoiceButton = document.getElementById("invoice-button");
invoiceButton.addEventListener("click", function () {
  printInvoice(orders[chosenOrder]);
});

let dailyLogButton = document.getElementById("daily-log");
dailyLogButton.addEventListener("click", function () {
  document.getElementById("print-table").innerHTML = document.getElementById("orders-table").innerHTML;
  printPage("Daily log", "Lab: Shapla PathLab", "Printed: " + now(), "");
  document.getElementById("print-table").innerHTML = "";
});

let monthlyButton = document.getElementById("monthly-pdf");
monthlyButton.addEventListener("click", function () {
  let bookings = document.getElementById("admin-bookings").textContent;
  let commission = document.getElementById("rule-commission").value;
  printPage(
    "Monthly booking report",
    "Monthly bookings: " + bookings,
    "Completed on time: 94.2% · Average report time: 18.4 hours",
    "Home collection charge: " + money(homeCharge) + " · Lab commission: " + commission + "%"
  );
});

openRole("guest");

let heroBook = document.getElementById("hero-book");
heroBook.addEventListener("click", function () {
  show("signin-popup");
});
