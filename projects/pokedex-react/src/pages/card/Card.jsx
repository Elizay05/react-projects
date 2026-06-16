import React, { useEffect, useState } from 'react'
import css from './card.module.scss'
import axios from "axios";
import { URL_POKEMON, URL_ESPECIES, URL_EVOLUCIONES } from "../../api/apiRest";
import { TbUmbrella2 } from 'react-icons/tb';


export default function Card({card}) {

  const [itemPokemon, setItemPokemon] = useState({});
  const [especiePokemon, setEspeciePokemon] = useState({});
  const [evoluciones, setEvoluciones] = useState([]);


  useEffect(() => {
    const dataPokemon = async () => {
      const api = await axios.get(`${URL_POKEMON}/${card.name}`);

      setItemPokemon(api.data);
    }

    dataPokemon(); 
  }, [card])

  useEffect(() => {
    const dataEspecie = async () => {

      const URL = card.url.split("/");

      const api = await axios.get(`${URL_ESPECIES}/${URL[6]}`);

      setEspeciePokemon({
        url_especie: api?.data?.evolution_chain,
        data: api?.data
      });
    }

    dataEspecie(); 
  }, [card])


  useEffect(() => {
    async function getPokemonImagen(id) {
      const response = await axios.get(`${URL_POKEMON}/${id}`);
      return response?.data?.sprites?.other["official-artwork"]?.front_default;
    }

    const arrayEvoluciones = [];

    if  (especiePokemon?.url_especie) {

      const obtenerEvoluciones = async () => {
        const arrayEvoluciones = [];
        const URL = especiePokemon?.url_especie?.url.split("/");
        const api = await axios.get(`${URL_EVOLUCIONES}/${URL[6]}`);
        const URL2 = api?.data?.chain?.species?.url?.split("/");
        const img1 = await getPokemonImagen(URL2[6]);
        arrayEvoluciones.push({
          img: img1,
          name: api?.data?.chain?.species?.name,
        });

        if (api?.data?.chain?.evolves_to?.length !== 0) {

          const DATA2 = api?.data?.chain?.evolves_to[0]?.species
          const ID = DATA2?.url.split("/");
          const img2 = await getPokemonImagen(ID[6]);

          arrayEvoluciones.push({
            img: img2,
            name: DATA2?.name,
          });


          if (api?.data?.chain?.evolves_to[0]?.evolves_to.length !== 0) {
            const DATA3 = api?.data?.chain?.evolves_to[0]?.evolves_to[0]?.species
            const ID = DATA3?.url?.split("/");
            const img3 = await getPokemonImagen(ID[6]);

            arrayEvoluciones.push({
              img: img3,
              name: DATA3?.name,
            });
          }
        }

        setEvoluciones(arrayEvoluciones);
        
        
      };

      obtenerEvoluciones();
    }

  }, [especiePokemon])


  let pokeId = itemPokemon?.id?.toString()

  if (pokeId?.length === 1) {
    pokeId = "00" + pokeId;
  }else if (pokeId?.length === 2) {
    pokeId = "0" + pokeId;
  }

  return (
    <div className={css.card}>
      <img className={css.card__image} src={itemPokemon.sprites?.other["official-artwork"]?.front_default} alt="pokemon" />
      <div className={ `bg-${especiePokemon?.data?.color?.name} ${css.card__info}` }>
        <strong className={css.pokemon__id}> {pokeId} </strong>
        <strong className={css.pokemon__name}> {itemPokemon?.name} </strong>
        <h4 className={css.pokemon__height}> Altura: {itemPokemon?.height}0 cm </h4>
        <h4 className={css.pokemon__weight}> Peso: {itemPokemon?.weight} Kg </h4>
        <h4 className={css.pokemon__habitat}> Habitat: {especiePokemon?.data?.habitat?.name} </h4>

        <div className={css.pokemon__stats}>
          {itemPokemon?.stats?.map((sta, index) => {
            return <h6 key={index} className={css.pokemon__stats__item}>
              <span className={css.pokemon__stats__item__name} >{sta.stat.name}</span>
              <progress value={sta.base_stat} max={110}> </progress>
              <span className={css.pokemon__stats__item__value} >{sta.base_stat}</span>
            </h6>;
          })}
        </div>


        <div className={css.pokemon__types}>
          {itemPokemon?.types?.map((ti, index) => {
            return <h6 key={index} className={`color-${ti.type.name} ${css.pokemon__types__item}`}>
              {""}
              {ti.type.name}
              {""}
            </h6>
          })}
        </div>

        <div className={css.pokemon__evolutions}>
          {evoluciones.map((evo, index) => {
            return(
              <div key={index} className={css.pokemon__evolutions__item}>
                <img src={evo.img} alt={evo.name} className={css.pokemon__evolutions__item__img} />
                <h6 className={css.pokemon__evolutions__item__name}>{evo.name}</h6>
              </div>
            )
          })
          }
        </div>
      </div>
    </div>
  )
}
