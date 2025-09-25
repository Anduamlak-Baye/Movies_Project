import express from 'express'
import axios from 'axios'
import bodyParser from 'body-parser'
import ejs, { render } from 'ejs'



const app = express()
const port = 3000
const MOVIES_API = 'https://api.imdbapi.dev'

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'))




app.get('/', async (req,res) => {
    console.log("Welcome")
    res.render('homepage.ejs')

    // const result = await axios.get(MOVIES_API + 't=spider+man')

})

app.get('/searchForAmovie', async (req,res) => {
    console.log(req.query.query)
    const title = req.query.query
    try {
        const result = await axios.get(MOVIES_API + "/search/titles?query=" + title+ "&limit=21")
        console.log(result.data.titles)
        const movies = result.data.titles
        res.render('scroll.ejs',{movies, showFullFilter: false})
    }catch(err){
        res.render('scroll.ejs',{movies: [], showFullFilter: false})
    }
})


app.get('/scrollPage', async (req,res) => {
    try{
        const result = await axios.get(MOVIES_API + "/titles?")
        const movies = result.data.titles
        console.log(movies)
        res.render('scroll.ejs',{movies, showFullFilter: true})
    }catch(err){
        res.render('scroll.ejs',{movies: [], showFullFilter: true})
    }
})

app.post("/filter", async (req,res) => {
    let filterer = "";

    const geners = req.body.genre;
    const types = req.body.type
    console.log(types)
     
    const typearray = Array.isArray(types) ? types : types ? [types] : [];
    typearray.forEach(element => {
        filterer += `types=${element}&`;
    });

    const genresArray = Array.isArray(geners) ? geners : geners ? [geners] : [];
    genresArray.forEach(element => {
        filterer += `genres=${element}&`;
    });

   
    if (req.body.releaseYear) {
        filterer += `startYear=${req.body.releaseYear}&`;
    }
    if (req.body.rating) {
        filterer += `minAggregateRating=${req.body.rating}&`;
    }
    if (req.body.sortBy) {
        filterer += `sortBy=${req.body.sortBy}&`;
    }
    if (req.body.sortOrder) {
        filterer += `sortOrder=${req.body.sortOrder}`;
    }
    

    console.log(filterer)


    try{
        const result = await axios.get(MOVIES_API + "/titles?" + filterer)
        filterer = ''
        const movies = result.data.titles
        console.log(movies)
        res.render('scroll.ejs',{movies, showFullFilter: true})
    }catch(err){
        res.render('scroll.ejs',{movies: [], showFullFilter: true})
    }



    console.log(req.body)
})

app.post("/randomMovie", async (req,res) => {
    let filterer = "";

    const geners = req.body.genre;
    const genresArray = Array.isArray(geners) ? geners : geners ? [geners] : [];
    genresArray.forEach(element => {
        filterer += `genres=${element}&`;
    });

   
    if (req.body.releaseYear) {
        filterer += `startYear=${req.body.releaseYear}&`;
    }
    if (req.body.rating) {
        filterer += `minAggregateRating=${req.body.rating}&`;
    }
 

    console.log(filterer)


    try{
        const result = await axios.get(MOVIES_API + "/titles?types=MOVIE&" + filterer)
        filterer = ''
        const num = (Math.floor((Math.random()) * 30))
        const movie = (result.data.titles)[num]
        console.log(movie)
        res.render('movieshower.ejs',{movie})
    }catch(err){
        res.render('movieshower.ejs',{movie: []})
    }



    console.log(req.body)
    console.log("YOO")
})

app.post("/showSelected", (req,res) => {
    console.log(req.body)
    const movie = {
        primaryImage:{
            url: req.body.poster
        },
        plot: req.body.plot,
        originalTitle: req.body.title,
        geners: req.body.geners,
        year: req.body.year,

        rating: {aggregateRating: req.body.rating}
        
    }
    res.render('movieshower.ejs', {movie})
})


app.listen(port, (req,res) => {
    console.log("Listening")
})
