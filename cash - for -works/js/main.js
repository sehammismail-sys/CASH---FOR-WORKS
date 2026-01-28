const jobs = [
  { title: "عامل بناء", category: "إنشاءات", status: "متاح" },
  { title: "متطوع إغاثة", category: "إغاثة", status: "مكتمل" },
  { title: "مساعد معلم", category: "تعليم", status: "متاح" }
];

function displayJobs(filter = "all") {
  let table = document.getElementById("jobsTable");
  table.innerHTML = "";

  jobs.forEach(job => {
    if (filter === "all" || job.category === filter) {
      let row = document.createElement("tr");

      row.className = job.status === "متاح" ? "available" : "closed";

      let statusBadge =
        job.status === "متاح"
          ? '<span class="badge bg-success">متاح</span>'
          : '<span class="badge bg-danger">مكتمل</span>';

      row.innerHTML = `
        <td>${job.title}</td>
        <td>${job.category}</td>
        <td>${statusBadge}</td>
      `;

      table.appendChild(row);
    }
  });
}

displayJobs();

$("#filter").on("change", function () {
  displayJobs(this.value);
});

$("#registerForm").on("submit", function (e) {
  e.preventDefault();

  const submitBtn = $(this).find("button[type='submit']");

  submitBtn.prop("disabled", true).text("جارٍ الإرسال...");

  $("#formMessage")
  .text("شكرًا لتسجيلك 🌱 سيتم التواصل معك خلال 48 ساعة")
  .removeClass("text-danger")
  .addClass("text-success")
  .hide()
  .fadeIn();

  setTimeout(() => {
    submitBtn.prop("disabled", false).text("إرسال");
    $("#registerForm")[0].reset();
  }, 2000);
});
