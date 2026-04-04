import React from 'react'
import { useLoaderData, useNavigate, useLocation } from 'react-router-dom'
import { Card } from '../components/UI/Card'

export const Movie = () => {
    const data = useLoaderData();
    const navigate = useNavigate();
    const location = useLocation();

    // Parse the current page from the URL query params
    const searchParams = new URLSearchParams(location.search);
    const currentPage = parseInt(searchParams.get("page")) || 1;
    const totalPages = data?.total_pages || 1000; // TMDB returns total_pages

    const movieData = data?.search || data?.Search || data?.results;

    // If it's a single movie object from TMDB/OMDB instead of a list
    const isSingleMovie = data && (data.id || data.imdbID);
    const moviesToRender = movieData || (isSingleMovie ? [data] : []);

    const handlePageChange = (direction) => {
        let newPage = currentPage;
        if (direction === "next" && currentPage < totalPages) newPage++;
        if (direction === "prev" && currentPage > 1) newPage--;
        
        navigate(`/movie?page=${newPage}`);
    };

    return (
        <div style={{ padding: "4rem 0" }}>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
                {moviesToRender.length > 0 ? (
                    moviesToRender.map((item) => {
                        return <Card key={item.id || item.imdbID || item.title} item={item} />
                    })
                ) : (
                    <div>No movie data found.</div>
                )}
            </ul>

            <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "4rem" }}>
                <button 
                    className="btn" 
                    onClick={() => handlePageChange("prev")} 
                    disabled={currentPage <= 1}
                    style={{ opacity: currentPage <= 1 ? 0.5 : 1, cursor: currentPage <= 1 ? "not-allowed" : "pointer" }}
                >
                    Previous
                </button>
                <div style={{ display: "flex", alignItems: "center", fontSize: "1.8rem", fontWeight: "bold", color: "#535bf2" }}>
                    Page {currentPage} of {totalPages}
                </div>
                <button 
                    className="btn" 
                    onClick={() => handlePageChange("next")}
                    disabled={currentPage >= totalPages}
                    style={{ opacity: currentPage >= totalPages ? 0.5 : 1, cursor: currentPage >= totalPages ? "not-allowed" : "pointer" }}
                >
                    Next
                </button>
            </div>
        </div>
    );
};
