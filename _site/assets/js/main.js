$(document).ready(function () {
    $(window).scroll(function () {
      // Calculate the scroll position
      var scrollPosition = $(this).scrollTop();
  
      // Set the threshold for the fade-in effect (60% of the page height)
      var threshold = 0.6 * ($(document).height() - $(window).height());
  
      // Check if the scroll position is beyond the threshold
      if (scrollPosition > threshold) {
        // Add the background-image class to fade it in
        $('.kasey--pic-1').addClass('visible');
      } else {
        // Remove the class if the scroll position is less than the threshold
        $('.kasey--pic-1').removeClass('visible');
      }
    });
  });