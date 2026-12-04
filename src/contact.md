---
layout: layouts/page.njk
title: Contact Us
pageTitlePrefix: Life Change Institute -
headerBgImage: /assets/img/contact-us.jpg
headerBgColor: rgba(135, 206, 235, 0.6)
headerClass: site-header--contact-img
showSideNav: false
---

<p>Please fill out the form below and a member of our team will promptly respond. Thank You!</p>

<form class="contact-form" static-form static-form-id="contact-inquiries" method="POST" aria-labelledby="contact-form-title">
<div class="form-group--alt-width">
    <label for="client-name">Full Name <span>*</span></label>
    <input type="text" id="client-name" name="full_name" placeholder="Jane Doe" autocomplete="name" required aria-describedby="client-name-help" />
</div>

<div class="form-group--alt-width">
    <label for="client-email">Email Address <span>*</span></label>
    <input type="email" id="client-email" name="email_address" placeholder="jane@email.com" autocomplete="email" inputmode="email" required aria-describedby="client-email-help" />
</div>

<div class="form-group--phone">
    <label for="client-phone">Phone Number</label>
    <input type="tel" id="client-phone" name="phone_number" placeholder="(000) 000-0000" autocomplete="tel" inputmode="tel" maxlength="14" pattern="\([0-9]{3}\) [0-9]{3}-[0-9]{4}" aria-describedby="client-phone-help" />
    <p id="client-phone-help" class="form-help">Enter a 10-digit US phone number.</p>
</div>

<div class="form-group">
    <label for="client-subject">Subject or Service Required <span>*</span></label>
    <input type="subject" id="client-subject" name="subject" placeholder="Coaching Services" required aria-describedby="client-subject" />
</div>

<div class="form-group">
    <label for="message">Leave a Message</label>
    <textarea id="message" name="message" placeholder="Leave a message" aria-describedby="message-help"></textarea>
</div>

<button type="submit" class="form-submit-button btn--default">Send Message</button>
</form>
<script>
const phoneInput = document.getElementById("client-phone");
  if (phoneInput) {
  phoneInput.addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 10);
  let formatted = digits;

if (digits.length > 6) {
formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
} else if (digits.length > 3) {
formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
} else if (digits.length > 0) {
formatted = `(${digits}`;
}

event.target.value = formatted;
});
}
</script>

<p>
    7410 Montgomery Blvd NE, Suite 202<br />
    Albuquerque, NM<br />
    87112
</p>

<p style="font-size: 1.5rem"><a href="tel:+15052805860" style="text-decoration: none; color: #333;">(505) 280-5860</a></p>

<p>The Life Change Institute is a team of qualified professional therapists, coaches, and trainers who work to improve the health and wellness of individuals, couples, families with teens, and professionals. We work closely with each client to help them achieve their optimal state of health and wellness while establishing personal skills and practices to prevent future ill health and trauma.</p>

<p>We also work with professionals to help them overcome obstacles and challenges in their careers, so they can achieve what they desire in their professional lives. If you would like to get in touch with us, please call 505-294-3900 and we will get back to you as soon as possible. Thank you for your interest!</p>
