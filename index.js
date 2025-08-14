import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let postArray = []; //creating an array to store all the post created

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("index.ejs");
});

app.post("/submit", (req, res) => {
    res.render("index.ejs",
      {
        comment: storePost(req), //calling the storepost function and passing it as a property for the object
        
      }
    );
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

function storePost(req){
  let post;
  let i = 0;
  post = req.body.post //collecting the value passed

  postArray.push(post); //storing the value in the array

  return postArray;
}

