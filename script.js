$(document).ready(function() {

    $(".container, .home").hide();

    $(".container, .home").fadeIn(1000);

    $("nav a").hover(
        function() {
            $(this).css("color", "#63d6e8");
        },
        function() {
            $(this).css("color", "white");
        }
    );

});