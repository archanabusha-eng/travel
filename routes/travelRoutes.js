const express=require('express');
const router = express.Router();
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

// ---------- In-memory "database" ----------
let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
    
  },
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

//   GET /api/posts?tag=japan&author=ravi

router.get("/api/posts", (req, res) => {
  res.send(posts);
});
// GET one post
router.get("/api/posts/:id", (req, res) => {
  const id=parseInt(req.params.id);
  const post=posts.find((p) => p.id === id);
  res.send(post);
});

// POST create a post
router.post("/api/posts", (req, res) => {
  const post=req.body;
  console.log(post);
  posts.push(post);
  res.send(posts);
});
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});






// PUT update a post
router.put("/api/posts/:id", (req, res) => {
  const int=parseInt(req.params.id);
  const post_update=req.body;
  const postIndex=posts.findIndex(p=>p.id===int);

  if(postIndex!==-1){
   posts[postIndex] = post_update;
   res.send(posts);
  }else{
    res.status(404).send({message:"Post not found"});
  }

});

// DELETE a post
router.delete("/api/posts/:id", (req, res) => {
  const int=parseInt(req.params.id);
  const postIndex=posts.findIndex(p=>p.id===int);
  if(postIndex!==-1){
    posts.splice(postIndex,1);
    res.send(posts);
  }else{
    res.status(404).send({message:"Post not found"});
  }

});
module.exports = router;