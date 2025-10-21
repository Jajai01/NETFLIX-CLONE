import React, { useState } from 'react'
import{ useRef } from 'react'
import{ useEffect } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import {Link} from 'react-router-dom'
const TitleCards = ({title,category}) => {

    const [apiData,setApiData] = useState([]);
    const cardsRef = useRef();

    const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOWVkYTljNjI2ZTUyMmRmODdjOWM1ZmU3MDg4OGEyNiIsIm5iZiI6MTc2MDk2NTczMy4zMTksInN1YiI6IjY4ZjYzNDY1NmNjOWY2NGZhNTY5MTUyZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ZBCYHJrOf574IOoj_90s9JDYtCrVyE3NAk0WNPNy3Yg'
    }
    };




    const handleWheel = (event)=> {
        event.preventDefault();
        cardsRef.current.scrollLeft += event.deltaY;
    }
    useEffect(()=> {

         fetch(`https://api.themoviedb.org/3/movie/${category? category:"now_playing"}?language=en-US&page=1`, options)
        .then(res => res.json())
        .then(res => setApiData(res.results))
        .catch(err => console.error(err));

        cardsRef.current.addEventListener('wheel', handleWheel)
    },[])
    return(
        <div className="TitleCards">
            <h2>{title? title:"Popular on Netflix"}</h2>
            <div className="card-list" ref={cardsRef}>
                {apiData.map((card,index)=>{
                    return <Link to={`/player/${card.id}`} className="card" key={index}>
                        <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt=""/>
                        <p>{card.original_title}</p>
                    </Link>
                })}
            </div>
        </div>
    )
}
export default TitleCards