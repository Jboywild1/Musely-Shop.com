
// let art = 0;


// const observer = new IntersectionObserver((entries) => {

//             entries.forEach((entry) => {

//                 if (entry.isIntersecting) {

//                     entry.target.classList.add('slidess.show');

//                 }

//             });

//         }, {

//             threshold: 0.3

//         });

//         document.querySelectorAll('.slidess').forEach((slidess) => {

//             observer.observe(slidess);

//         });


        function addToCart () {
            alert('Successfuly Added to Cart');
               console.log('Added to cart');
               art += 1;
              console.log(` Cart Quantity: ${(art)}`);
        }

        

       
        document.getElementById("viewMore").onclick = function () {
            window.location.href = "products.html";
        };
            

             
        document.getElementById("signIn").onclick = function () {
            window.location.href = "signedin.html";
        };

        const btn = document.getElementById("drop-btn");
        const menu = document.getElementById("drop-content");

        // Toggle the menu on click
        btn.addEventListener("click", (e) => {
        e.stopPropagation(); // Prevents immediate closing
        menu.classList.toggle("hidden");
        });

        // Close menu if clicking anywhere else on the page
        window.addEventListener("click", () => {
        if (!menu.classList.contains("hidden")) {
            menu.classList.add("hidden");
        }
        });