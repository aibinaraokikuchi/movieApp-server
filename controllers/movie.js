const Movie = require("../models/Movie");


module.exports.addMovie = async (req, res) => {
  try {

  	const movie = await Movie.create(req.body);
    return res.status(201).send(movie);
  } catch (err) {
    console.error(err);
    return res
      .status(400)
      .send({ message: 'Invalid movie data', error: err.message });
  }

};


module.exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    return res.status(200).send({ movies: (movies) });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error' });
  }

};


module.exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).send({ message: 'Movie not found' });
    }
    return res.status(200).send(movie);
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error' });
  }

};


module.exports.updateMovie = async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedMovie) return res.status(404).send({ message: 'Movie not found' });
    return res.status(200).send({
    	message: "Movie updated successfully",
    	updatedMovie: updatedMovie
    })

  } catch (err) {
    console.error(err);
    return res.status(400).send({ message: 'Invalid data', error: err.message });
  }
};


module.exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);

    if (!movie) {
      return res.status(404).send({ message: 'Movie not found' });
    }

    return res.status(200).send({ message: 'Movie deleted successfully' });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error' });
  }
};


module.exports.addMovieComment = async (req, res) => {
  try {
    const { comment } = req.body;

    if (!comment || comment.trim() === '') {
      return res.status(400).send({ message: 'Comment text is required' });
    }

    if (!req.user || !req.user.id) {
      return res.status(401).send({ message: 'Unauthorized' });
    }

    const updatedMovie = await Movie.findById(req.params.id);
    if (!updatedMovie) {
      return res.status(404).send({ message: 'Movie not found' });
    }

    updatedMovie.comments.push({
      userId: req.user.id,
      comment: comment.trim()
    });

    await updatedMovie.save();

    return res.status(200).send({ message: 'comment added successfully', updatedMovie });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error' });
  }
};


module.exports.getMovieComments = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).send({ message: 'Movie not found' });
    }

    const comments = movie.comments.map((c) => ({
      userId: c.userId || c.user,
      comment: c.comment,
      _id: c._id
    }));

    return res.status(200).send({ comments });
  } catch (err) {
    console.error(err);
    return res.status(500).send({ message: 'Server error' });
  }
};
