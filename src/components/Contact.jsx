import React from 'react';
import {openingHours, socials} from "@/utils/index.jsx";

function Contact(props) {
    return (
        <>
            <footer id={'contact'}>
                <div className={'content'}>
                    <h2>Where to Find Us</h2>

                    <div>
                        <h3>Visit Our Store</h3>
                        <p>456, Raq Blvd. #404, Los Angeles, CA 90210</p>
                    </div>

                    <div>
                        <h3>Contact Us</h3>
                        <p>+212 6600000</p>
                        <p>hello@gmail.com</p>
                    </div>

                    <div>
                        <h3>Open Every Day Us</h3>
                        {openingHours.map((item, index) => (
                            <div key={index}>{item.day} : {item.time}</div>
                        ))}
                    </div>

                    <div>
                        <h3>Socials</h3>
                        <div>
                            {socials.map((item, index) => (
                                <div></div>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Contact;