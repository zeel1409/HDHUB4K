import { NavLink, useLoaderData } from "react-router-dom";
import "../UI/Card.css";

export const MovieDetails = () => {
    const movieData = useLoaderData();

    if (!movieData || !movieData.id) {
        return (
            <div style={{ color: "#fff", textAlign: "center", marginTop: "8rem", fontSize: "2rem" }}>
                Movie not found.
            </div>
        );
    }

    // TMDB API field names
    const {
        title,
        poster_path,
        release_date,
        vote_average,
        runtime,
        genres = [],
        overview,
        revenue,
        tagline,
        status,
    } = movieData;

    // Poster URL
    const poster = poster_path
        ? `https://image.tmdb.org/t/p/w500${poster_path}`
        : "https://via.placeholder.com/300x450?text=No+Poster";

    // Runtime: TMDB gives number (minutes)
    const hours = runtime ? Math.floor(runtime / 60) : 0;
    const minutes = runtime ? runtime % 60 : 0;
    const formattedTime = runtime ? `${hours}hr ${minutes}min` : "N/A";

    // Rating
    const rating = vote_average ? vote_average.toFixed(1) : "N/A";

    // Year
    const year = release_date ? release_date.split("-")[0] : "N/A";

    // Box office
    const boxOffice = revenue && revenue > 0
        ? `$${revenue.toLocaleString()}`
        : "N/A";

    return (
        <li className="hero-container hero-movie-container">
            <div className="main-container">
                <figure className="movie">
                    <div className="movie__hero">
                        <img src={poster} alt={title} className="movie__img" />
                    </div>

                    <div className="movie__content">
                        <div className="movie__title">
                            <h1 className="heading__primary">
                                {title} <i className="fas fa-fire"></i>
                            </h1>
                            {genres.slice(0, 1).map((g) => (
                                <div key={g.id} className="movie__tag movie__tag--1">
                                    #{g.name}
                                </div>
                            ))}
                            <div className="movie__tag movie__tag--2">Year: {year}</div>
                        </div>

                        {tagline && (
                            <p className="movie__description" style={{ fontStyle: "italic" }}>
                                "{tagline}"
                            </p>
                        )}

                        <p className="movie__description">{overview || "No description available."}</p>
                        <br />
                        <p className="movie__description">Status: {status || "N/A"}</p>

                        {genres.length > 0 && (
                            <p className="movie__description">
                                Genres: {genres.map((g) => g.name).join(", ")}
                            </p>
                        )}

                        <div className="movie__details">
                            <p className="movie__detail">
                                <span className="icons icons-red">
                                    <i className="fas fa-camera-retro"></i>
                                </span>
                                Rating: {rating}
                            </p>
                            <p className="movie__detail">
                                <span className="icons icons-grey">
                                    <i className="fas fa-clock"></i>
                                </span>
                                {formattedTime}
                            </p>
                            <p className="movie__detail">
                                <span className="icons icons-yellow">
                                    <i className="fas fa-file-invoice-dollar"></i>
                                </span>
                                {boxOffice}
                            </p>
                        </div>

                        <div>
                            <NavLink
                                to="/movie"
                                className="movie__tag movie__tag--2"
                                style={{ textAlign: "center", fontSize: "1.6rem" }}
                            >
                                ← Go Back
                            </NavLink>
                        </div>
                    </div>

                    <div className="movie__price">{boxOffice}</div>
                </figure>
            </div>
        </li>
    );
};