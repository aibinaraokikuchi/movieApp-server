const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  
    userId: { 
    	type: mongoose.Schema.Types.ObjectId, ref: 'User', 
    	required: true 
    },

    comment: { 
    	type: String, 
    	required: true 
    }
  
});

const movieSchema = new mongoose.Schema({

	title: {
		type: String,
		required: [true, "Movie Name is Required"]
	},

	director: { 
		type: String, 
		required: true 
	},

	year: { 
		type: Number, 
		required: true 
	},

	description: {
		type: String,
		required: [true, "Movie description is Required"]
	},

	genre: { 
		type: String, 
		required: true 
	},

    subGenre: { 
    	type: String 
    },

    comments: [commentSchema]
})


module.exports = mongoose.model("Movie", movieSchema);