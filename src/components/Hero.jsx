import React, {useRef} from 'react';
import {useGSAP} from "@gsap/react";
import {ScrollTrigger, SplitText} from 'gsap/all'
import gsap from 'gsap'
import {useMediaQuery} from "react-responsive";

function Hero(props) {
    const videoRef = useRef()
    const isMobile = useMediaQuery({maxWidth: 767})

    useGSAP(() => {
        const heroSplit = new SplitText('.title', {type: 'chars, words'});

        heroSplit.chars.forEach((char, i) => char.classList.add('text-gradient'))

        gsap.from(heroSplit.chars, {
            yPercent: 100,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.06,

        })

        gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        })
            .to('.right-leaf', {y: 200}, 0)
            .to('.left-leaf', {y: -200}, 0)

        const startValue = isMobile ? 'top 50%' : 'center 60%';
        const endValue = isMobile ? '120% top' : 'bottom top';

        const tl=gsap.timeline({
            scrollTrigger: {
                trigger: 'video',
                start:startValue,
                end:endValue,
                scrub: true,
                pin:true
            }
        })

        videoRef.current.onloadedmetadata=()=>{
            tl.to(videoRef.current, {
                currentTime:videoRef.current.duration,
            })
        }
    }, [])
    return (
        <>
            <section id={'hero'} className={'noisy'}>
                <h1 className={'title'}>MOJITO</h1>

                <div className={'body'}>
                    <div className={'content'}>
                        <div className={'space-y-5'}>
                            <p className={'subtitle'}>
                                Lorem ipsum dolor sit amet, cZua. Ut enim ad minim veniam, quis nostrud exercitation
                                ullamco
                            </p>
                        </div>
                    </div>

                    <div className={'view-cocktails'}>
                        <p className={'subtitle'}>
                            Lorem ipsum dolor sit amet, consectetur adi minim veniam, quis nostrud exercitation ullamco
                        </p>
                        <a href="#">View</a>
                    </div>
                </div>
            </section>
            <div className={'video absolute inset-0'}>
                <video
                    ref={videoRef}
                    src="/videos/output.mp4" muted playsInline preload={'auto'} />
            </div>
        </>
    );
}

export default Hero;