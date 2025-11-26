import React from 'react';
import {sliderLists} from "@/utils/index.jsx";

function Menu(props) {
    return (
        <>
            <section id={'menu'} aria-labelledby={'menu-heading'}>
                <h2 id={'menu-heading'} className={'sr-only'}>Cocktails Menu</h2>

                <nav className={'cocktail-tabs'} aria-label={'Cocktails Navigation'}>
                    {sliderLists.map((item, index) => (
                        <button key={index}>
                            {item.name}
                        </button>
                    ))}
                </nav>
            </section>
        </>
    );
}

export default Menu;