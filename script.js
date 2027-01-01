$(document).ready(function () {
  $("#regForm").on("submit", function (e) {
    e.preventDefault();
    let valid = true;

    $(".error-msg").hide();

    const fullName = $("#fullname").val().trim();
    if (fullName.length < 3) {
      $("#err-fullname").text("Please enter your full name (min 3 characters).").fadeIn(200);
      valid = false;
    }

    const email = $("#email").val().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      $("#err-email").text("Please enter a valid email address.").fadeIn(200);
      valid = false;
    }

    const phone = $("#phone").val().trim();
    if (!/^\d{10}$/.test(phone)) {
      $("#err-phone").text("Please enter a valid 10-digit phone number.").fadeIn(200);
      valid = false;
    }

    const dob = $("#dob").val();
    if (!dob) {
      $("#err-dob").text("Please select your date of birth.").fadeIn(200);
      valid = false;
    }

    const gender = $("input[name='gender']:checked").val();
    if (!gender) {
      $("#err-gender").text("Please select your gender.").fadeIn(200);
      valid = false;
    }

    const course = $("#course").val();
    if (!course) {
      $("#err-course").text("Please select a course/program.").fadeIn(200);
      valid = false;
    }

    if (!valid) {
      $("html, body").animate({ scrollTop: $(".error-msg:visible").first().offset().top - 100 }, 300);
      return;
    }

    // Gather optional fields
    const skills = [];
    $("input[name='skills']:checked").each(function () {
      skills.push($(this).val());
    });
    const address = $("#address").val().trim();
    const submittedAt = new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    // Populate formatted summary table safely using .text()
    $("#out-fullname").text(fullName);
    $("#out-email").text(email);
    $("#out-phone").text(phone);
    $("#out-dob").text(dob);
    $("#out-gender").text(gender);
    $("#out-course").text(course);
    $("#out-skills").text(skills.length ? skills.join(", ") : "None selected");
    $("#out-address").text(address || "Not provided");
    $("#out-time").text(submittedAt);

    // Smoothly transition from form to summary
    $("#formCard").fadeOut(280, function () {
      $("#summaryCard").fadeIn(350);
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  });

  $("#editBtn").on("click", function () {
    $("#summaryCard").fadeOut(280, function () {
      $("#formCard").fadeIn(350);
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  });

  $("#resetBtn").on("click", function () {
    $("#regForm")[0].reset();
    $(".error-msg").hide();
    $("#summaryCard").fadeOut(280, function () {
      $("#formCard").fadeIn(350);
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  });
});
