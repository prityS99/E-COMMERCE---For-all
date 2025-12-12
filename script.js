// HAMBURGER MENU 

    function toggleMenu() {
        var navLinks = document.getElementById("navLinks");
        navLinks.classList.toggle("active");
    
    }


// NAVBAR BG CHANGE

 window.addEventListener("scroll", function () {
        var header = document.querySelector("header");
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    

    document.addEventListener("DOMContentLoaded", function () {
        const products = document.querySelectorAll(".product");
    
        function slideUpOnScroll() {
            products.forEach((product) => {
                const rect = product.getBoundingClientRect();
                if (rect.top < window.innerHeight - 50) {
                    product.classList.add("animate");
                }
            });
        }
    
        window.addEventListener("scroll", slideUpOnScroll);
        slideUpOnScroll(); // Run on page load
    });
    
