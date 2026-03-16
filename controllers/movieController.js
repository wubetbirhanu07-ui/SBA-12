import axios from "axios";

const OMDB_URL = "http://www.omdbapi.com/";

// SEARCH MOVIES
export const searchMovies = async (req, res) => {
  const title = req.query.title;

  if (!title) {
    return res.status(400).json({
      error: "Title query parameter is required",
    });
  }

  try {
    const response = await axios.get(OMDB_URL, {
      params: {
        s: title,
        apikey: process.env.OMDB_API_KEY,
      },
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: "Error fetching movies",
    });
  }
};

// GET MOVIE DETAILS
export const getMovieDetails = async (req, res) => {
  const movieId = req.params.id;

  try {
    const response = await axios.get(OMDB_URL, {
      params: {
        i: movieId,
        apikey: process.env.OMDB_API_KEY,
      },
    });

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: "Error fetching movie details",
    });
  }
};
