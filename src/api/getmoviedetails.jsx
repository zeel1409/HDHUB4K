export const MovieDetailsLoader = async ({ params }) => {
    const { id } = params;
    try {
        const Response = await fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`
            }
        })
        const data = await Response.json()
        return data;
    }
    catch (error) {
        console.log(error)
    }
}   