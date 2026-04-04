import React from 'react'
import './Card.css'
import { NavLink } from 'react-router-dom';

export const Card = ({ item }) => {
    // Adapt to both OMDB and TMDB API data formats
    const title = item.Title || item.title || item.original_title;
    const year = item.Year || (item.release_date ? item.release_date.split('-')[0] : 'N/A');
    const overview = item.overview || item.Plot || ''; // extract movie description

    // TMDB uses 'poster_path' which needs a base URL, OMDB uses a full 'Poster' URL
    const poster = (item.Poster && item.Poster !== 'N/A')
        ? item.Poster
        : (item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : 'https://via.placeholder.com/300x450?text=No+Poster');

    // const navigate = useNavigate();

    return (

        <li className='card'>
            <div className="main">
                <div className="poster">
                    <img src={poster} alt={title} className='poster' />
                </div>
                <div className="content">
                    <h3 className='title'>{title}</h3>
                    <div className='info-row'>
                        <p className='year'>{year}</p>
                    </div>
                    {overview && (
                        <div className='overview-container'>
                            <p className='overview'>{overview}</p>
                        </div>
                    )}
                    <NavLink to={`/movie/${item.id}`}>
                        <button className='btn'>Details</button>
                    </NavLink>

                </div>
            </div>
        </li>

    )
}