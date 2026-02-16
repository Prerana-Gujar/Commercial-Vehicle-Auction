import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <div>
      <div class="container my-5">
        <footer class="text-center text-lg-start text-color">
          <div class="container-fluid p-4 pb-0">
            <section class="">
              <div class="row">
                <div class="col-lg-4 col-md-6 mb-4 mb-md-0">
                  <h5 class="text-uppercase text-color">
                    CV Auction System
                  </h5>

                  <p>
                    Welcome to our commercial vehicle auction platform, where sellers showcase vehicles and buyers take part in online bidding. 
                    Explore, engage, and bid smartly for unparalleled experiences! 
                   </p>
                </div>

                <div class="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 class="text-uppercase text-color-4">About us</h5>

                  <ul class="list-unstyled mb-0">
                    <li>
                      <a href="/aboutus" class="text-color">
                        Link 1
                      </a>
                    </li>
                    <li>
                      <a href="#!" class="text-color">
                        Link 2
                      </a>
                    </li>
                    <li>
                      <a href="#!" class="text-color">
                        Link 3
                      </a>
                    </li>
                    <li>
                      <a href="#!" class="text-color">
                        Link 4
                      </a>
                    </li>
                  </ul>
                </div>

                <div class="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 class="text-uppercase text-color-4">Contact us</h5>

                  <ul class="list-unstyled mb-0">
                    <li>
                      <a href="tel:+917200556025" class="text-color">
                        <i className="bi bi-telephone"></i>
                        TelePhone
                      </a>
                    </li>
                    <li>
                      <a href="mailto:dummymailforpractice2025@gmail.com" class="text-color">
                        <i className="bi bi-envelope"></i>
                        Email
                      </a>
                    </li>
                    <li>
                     <a  href="https://wa.me/917200556025"  class="text-color">
                        <i className="bi bi-whatsapp"></i>
                        WhatsApp
                      </a>
                    </li>
                    <li>
                      <a href="https://www.google.com/maps/place/Pune,+Maharashtra,+India"  class="text-color">
                        <i className="bi bi-geo-alt"></i>
                        Location
                      </a>
                    </li>
                  </ul>
                </div>

                <div class="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 class="text-uppercase text-color-4">Careers</h5>

                  <ul class="list-unstyled mb-0">
                    <li>
                      <a href="#!" class="text-color">
                        Link 1
                      </a>
                    </li>
                    <li>
                      <a href="#!" class="text-color">
                        Link 2
                      </a>
                    </li>
                    <li>
                      <a href="#!" class="text-color">
                        Link 3
                      </a>
                    </li>
                    <li>
                      <a href="#!" class="text-color">
                        Link 4
                      </a>
                    </li>
                  </ul>
                </div>

                <div class="col-lg-2 col-md-6 mb-4 mb-md-0">
                  <h5 class="text-uppercase text-color-4">Follow Us</h5>

                  <ul class="list-unstyled mb-0">
                    <li>
                      <a href="https://facebook.com" class="text-color">
                         <i className="bi bi-facebook"></i>
                         Facebook
                      </a>
                    </li>
                    <li>
                      <a href="https://twitter.com" class="text-color">
                        <i className="bi bi-twitter-x"></i>
                        Twitter
                      </a>
                    </li>
                    <li>
                      <a href="https://youtube.com" class="text-color">
                        <i className="bi bi-youtube"></i>
                        Youtube
                      </a>
                    </li>
                    <li>
                      <a href="https://linkedin.com" class="text-color">
                        <i className="bi bi-linkedin"></i>
                        LinkedIn
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <hr class="mb-4" />

            <section class="">
              <p class="d-flex justify-content-center align-items-center">
                <span class="me-3 text-color">Login from here</span>
                <Link to="/user/login" class="active">
                  <button
                    type="button"
                    class="btn btn-outline-light btn-rounded bg-color custom-bg-text"
                  >
                    Log in
                  </button>
                </Link>
              </p>
            </section>

            <hr class="mb-4" />
          </div>

          <div class="text-center">
           Copyright © 2026 CV Auction Tech.Ltd
            
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Footer;
