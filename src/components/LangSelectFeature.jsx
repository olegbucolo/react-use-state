import { useState } from 'react';
import langData from '../../data/languages';
import { DataButton } from './DataButton';

export function LangSelectFeature() {
    const [currP, setCurrP] = useState('NO DATA');

    return (
        <>
            <div className="container m-5 px-0">

                {

                    langData.map(lang => {
                        return (
                            <DataButton
                                key={lang.id}
                                buttonName={lang.title}
                                langDesc={lang.description}
                                setCurrP={setCurrP} />
                        )

                    })
                }
            </div>
            <p className="border border-dark-subtle px-3 py-5 m-5 rounded">{currP}</p>

        </>

    )
}