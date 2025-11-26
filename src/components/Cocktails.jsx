import React from 'react';
import {cocktailLists, mockTailLists} from "../utils/index.jsx";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

function Cocktails(props) {
    useGSAP(() => {
        const parallaxTimeLine = gsap.timeline({
            scrollTrigger: {
                triggerType: "#cocktails",
                start: 'top 30%',
                end: 'bottom 80%',
                scrub: true
            }
        })

        parallaxTimeLine
            .from('#c-left-leaf', {
                x: -100, y: 100
            })
            .from('#c-right-leaf', {
                x: -100, y: 100
            })

    })

    return (
        <>
            <section id={"cocktails"} className={'noisy'}>
                <img src="/images/cocktail-left-leaf.png" alt="l-leaf" id={'c-left-leaf'}/>
                <img src="/images/cocktail-right-leaf.png" alt="r-leaf" id={'c-right-leaf'}/>

                <div className={'list'}>
                    <div className={'popular'}>
                        <h2>Most popular cocktails:</h2>
                        <ul>
                            {
                                cocktailLists.map((drink, index) => (
                                    <li key={index}>
                                        <div className={'md:me-28'}>
                                            <h3>{drink.name}</h3>
                                            <p>{drink.country} | {drink.detail}</p>
                                            <span>- {drink.price}</span>
                                        </div>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className={'loved'}>
                        <h2>Most popular cocktails:</h2>
                        <ul>
                            {
                                mockTailLists.map((drink, index) => (
                                    <li key={index}>
                                        <div className={'me-28'}>
                                            <h3>{drink.name}</h3>
                                            <p>{drink.country} | {drink.detail}</p>
                                            <span>- {drink.price}</span>
                                        </div>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Cocktails;