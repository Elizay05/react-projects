import React from "react";
import css from "./Header.module.scss";
import logo from "../../assets/pokemon.png";
import * as FaIcons from "react-icons/fa";


export default function Header({ getSearch, inputRef }) {
    console.log(css);
    return (
        <nav className={css.header}>
            <div className={css.header__container}>
                <div className={css.header__logo}>
                    <img src={logo} alt="pokemon logo" />
                </div>
                <div className={css.header__search}>
                    <div>
                        <FaIcons.FaSearch />
                    </div>
                    <input
                        ref={inputRef}
                        type="search"
                        name="search"
                        placeholder="Search Pokemon"
                        onChange={(e) => getSearch(e.target.value)}
                    />
                </div>
            </div>
        </nav>
    );
}