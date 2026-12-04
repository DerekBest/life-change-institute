$(document).ready(function () {
  $(".menu--drop-down > a").on("click", function (e) {
    e.preventDefault();
    var $subMenu = $(this).next(".menu--sub-menu");
    var $symbol = $(this).find(".symbol");

    if ($subMenu.hasClass("open")) {
      $subMenu.removeClass("open");
      $symbol.text("+");
    } else {
      $(".menu--sub-menu").removeClass("open");
      $(".symbol").text("+");
      $subMenu.addClass("open");
      $symbol.text("-");
    }
  });

  $(window).on("scroll", function () {
    $(".nav--top").toggleClass("sticky", $(window).scrollTop() > 0);
  });

  $("#burger-menu").on("click", function () {
    $("#menu").toggleClass("show");
  });
});
