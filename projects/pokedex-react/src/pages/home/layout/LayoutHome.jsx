import React, { useEffect, useState } from "react";
import css from './layout.module.scss'
import Header from "../../header/Header";
import Card from "../../card/Card";
import axios from "axios";
import * as FaIcons from "react-icons/fa";
import { URL_POKEMON } from "../../../api/apiRest";

export default function LayoutHome() {

    const [arrayPokemon, setArrayPokemon] = useState([]);
    const [globalPokemon, setGlobalPokemon] = useState([]);
    const [xpage, setXpage] = useState(1);
    const [search, setSearch] = useState('');
    const inputRef = React.useRef(null);


    useEffect(() => {
        
        const api = async () => {

            const limit = 15;
            const xp = (xpage - 1) * limit;
            const apiPoke = await axios.get(`${URL_POKEMON}/?offset=${xp}&limit=${limit}`);

            setArrayPokemon(apiPoke.data.results);
        }

        api();
        getGlobalPokemons();
    }, [xpage])


    const getGlobalPokemons = async () => {
        const res = await axios.get(`${URL_POKEMON}/?offset=0&limit=1000`);

        const promises = res.data.results.map( pokemon => {
            return pokemon;
        });

        const results = await Promise.all(promises);

        setGlobalPokemon(results);
    }

    const changePage = (page) => {
        setXpage(page);
        setSearch('');
        if (inputRef.current) inputRef.current.value = '';
    }


    const filterPokemons = search?.length > 0
    ? globalPokemon?.filter(pokemon => pokemon?.name?.includes(search))
    : arrayPokemon

    const totalPages = Math.round(globalPokemon?.length / 25);

    const getSearch = (e) => {
        const texto = e.toLowerCase();
        setSearch(texto);
        setXpage(1);
    }
    

    return (
        <div className={css.layout}>
            <Header getSearch={getSearch} inputRef={inputRef} />

            <section className={css.section__pagination}>
                <div className={css.section__pagination__container}>
                    <span
                        className={css.section__pagination__container__item__left}
                        onClick={() => {
                            if (xpage === 1) return;
                            changePage(xpage - 1);
                        }}
                    >
                        <FaIcons.FaAngleLeft />
                    </span>

                    {(() => {
                        if (xpage <= 2) {
                            return (
                                <>
                                    {[1, 2].map(page => (
                                        <span
                                            key={page}
                                            className={`${css.section__pagination__container__item} ${page === xpage ? css['section__pagination__container__item--active'] : ''}`}
                                            onClick={() => changePage(page)}
                                        >
                                            {page}
                                        </span>
                                    ))}
                                    <span className={css.section__pagination__container__item__static}>...</span>
                                    <span
                                        className={css.section__pagination__container__item}
                                        onClick={() => changePage(totalPages)}
                                    >
                                        {totalPages}
                                    </span>
                                </>
                            );
                        }

                        if (xpage >= totalPages - 1) {
                            return (
                                <>
                                    <span
                                        className={css.section__pagination__container__item}
                                        onClick={() => changePage(1)}
                                    >
                                        1
                                    </span>
                                    <span className={css.section__pagination__container__item__static}>...</span>
                                    {[totalPages - 1, totalPages].map(page => (
                                        <span
                                            key={page}
                                            className={`${css.section__pagination__container__item} ${page === xpage ? css['section__pagination__container__item--active'] : ''}`}
                                            onClick={() => changePage(page)}
                                        >
                                            {page}
                                        </span>
                                    ))}
                                </>
                            );
                        }

                        return (
                            <>
                                {[xpage - 1, xpage, xpage + 1].map(page => (
                                    <span
                                        key={page}
                                        className={`${css.section__pagination__container__item} ${page === xpage ? css['section__pagination__container__item--active'] : ''}`}
                                        onClick={() => changePage(page)}
                                    >
                                        {page}
                                    </span>
                                ))}
                            </>
                        );
                    })()}

                    <span
                        className={css.section__pagination__container__item__right}
                        onClick={() => {
                            if (xpage === totalPages) return;
                            changePage(xpage + 1);
                        }}
                    >
                        <FaIcons.FaAngleRight />
                    </span>
                </div>
            </section>

            <div className={css.card__container}>

                {filterPokemons.map((card, index) => {
                    return <Card key={index} card={card} />;
                })}

            </div>
        </div>
    )
}