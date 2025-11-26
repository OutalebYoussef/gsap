import React from 'react';
import ScrollReveal from "@/components/ui/ScrollReveal.jsx";
import {BlurFade} from "@/components/ui/blur-fade.jsx";
import {ScrollAnimation, ScrollScale, ScrollTranslateY} from "@/components/systaliko-ui/blocks/scroll-animation.jsx";
import {Button} from "@/components/ui/button.jsx";
import {GridBento} from "@/components/systaliko-ui/blocks/grid-bento.jsx";
import {
    MorphingDialog, MorphingDialogClose,
    MorphingDialogContainer, MorphingDialogContent,
    MorphingDialogImage,
    MorphingDialogTrigger
} from "@/components/ui/morphing-dialog.jsx";
import {XIcon} from "lucide-react";

function About(props) {

    return (
        <>
            <div id={'about'}>
                <BlurFade delay={0.25 + 5 * 0.05} inView>
                    <ScrollAnimation className="p-8">
                        <ScrollTranslateY className="h-dvh grid grid-cols-12 grid-rows-1">
                            <ScrollScale
                                className="col-start-2 col-end-12 row-start-1 row-end-2 flex flex-col justify-center items-center space-y-6 text-center"
                                scaleRange={[0, 1]}
                                inputRange={[0.4, 0.9]}
                            >
                                <div className={'content'}>
                                    <div className={'md:col-span-8'}>
                                        <p className={'badge'}>Best Cocktails</p>
                                        <h3>
                                            Where every details matters <span className={'text-white'}>-</span>
                                            from muddle to garnish
                                        </h3>
                                    </div>
                                    <div className={'sub-content'}>
                                        <p>

                                            Every cocktail we serve is a reflection of our obsession with detail — from
                                            the
                                            first muddle to the final garnish. That care is what turns a simple drink
                                            into
                                            something truly memorable
                                        </p>
                                        <div>
                                            <p className={'md:text-3xl text-xl font-bold'}>
                                                <span>4.5</span>/5
                                            </p>
                                            <p className={'text-sm text-white-100'}>More than +12000 customers</p>
                                        </div>
                                    </div>
                                </div>
                            </ScrollScale>
                            <GridBento
                                className="[&>*:first-child]:origin-[10%_0%] col-start-1 row-start-1 pointer-events-none row-end-2 col-end-13">
                                {
                                    ['abt3.png','abt5.png','abt1.png','abt2.png','abt4.png']
                                        .map((item, index) => (
                                            <ScrollScale
                                                inputRange={[0, 0.5]}
                                                scaleRange={[1, 0.5]}
                                                className="overflow-hidden"
                                            >
                                                <img className="size-full object-cover rounded-xl shadow-xl" src={`/images/${item}`}
                                                     alt={`grid-img-${index}`}/>

                                            </ScrollScale>
                                        ))
                                }

                            </GridBento>
                        </ScrollTranslateY>
                    </ScrollAnimation>
                </BlurFade>

            </div>
        </>
    );
}

export default About;