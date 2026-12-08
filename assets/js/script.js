$(document).ready(function(){


  // Contact form script function below
$("#contact-form").validate({

        
        rules: {
            name: {
                required: true,
                minlength: 3
            },
            subject: {
                required: true
            },
            phone: {
                required: true,
                digits: true,
                minlength: 10,
                maxlength: 10
            },
            email: {
                required: true,
                email: true
            }
        },

        
        messages: {
            name: {
                required: "Please enter your name",
                minlength: "Name must be at least 3 characters"
            },
            subject: {
                required: "Please enter your subject or reason for contact"
            },
            phone: {
                required: "Please enter your phone number",
                digits: "Numbers only please",
                minlength: "Must be 10 digits",
                maxlength: "Must be 10 digits"
            },
            email: {
                required: "Please enter your email",
                email: "Please enter a valid email"
            }
        }

    });


    // Accordion function below - Used for the FAQ
    $( function() {
    $( "#accordion" )
      .accordion({
        header: "> div > h3"
      })
      .sortable({
        axis: "y",
        handle: "h3",
        stop: function( event, ui ) {
          // IE doesn't register the blur when sorting
          // so trigger focusout handlers to remove .ui-state-focus
          ui.item.children( "h3" ).triggerHandler( "focusout" );
 
          // Refresh accordion to handle new order
          $( this ).accordion( "refresh" );
        }
      });
  } );


  // Date picker function below used for the appointment booking 
  $( function() {
    $( "#datepicker" ).datepicker({
      changeMonth: true,
      changeYear: true
    });
  } );



    // Carousel script function below used for the council image carousel
  $(function() {
  $('.product-carousel').slick({
    dots: true,
    arrows: true,
    autoplay: true,
    autoplayspeed: 3000
  });
});


// Gallery lightbox script function below
document.addEventListener("ilb:start", (e) => {
  console.log("The lightbox was started with element: ");
  console.log(e.target);
});

document.addEventListener("ilb:quit", () => {
  console.log("The lightbox was closed.");
});

document.addEventListener("ilb:loaded", () => {
  console.log("A new image was loaded");
});

document.addEventListener("ilb:previous", (e) => {
  console.log("Previous image: ");
  console.log(e.target);
});

document.addEventListener("ilb:next", (e) => {
  console.log("Next image: ");
  console.log(e.target);
});



});
