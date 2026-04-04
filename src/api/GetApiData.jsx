



export const GetApiData = async ({ request }) => {
    try {
        const url = new URL(request.url);
        const page = url.searchParams.get("page") || 1;

        const Response = await fetch(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`, {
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