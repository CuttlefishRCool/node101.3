const express = require('express');
const port = 3000;
const axios = require('axios').default;
const API_KEY = '36bc7d6b';
const app = express();

// When making calls to the OMDB API make sure to append the '&apikey=8730e0e' parameter
let cache = new Object();

app.get('/',  (req, res) => {
    if(cache[req.url]){
         console.log("cache found");
         res.json(cache[req.url]);
    } else {
 axios.get(`http://www.omdbapi.com/${req.url}&apikey=${API_KEY}`)
  .then(function (response) {
    // handle success
    cache[req.url] = response.data;

    res.json(response.data);
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  });
}
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

module.exports = app;