let express = require("express");
let { MongoClient, ObjectId } = require("mongodb");

let app = express();
app.use(express.json());

let url = "mongodb://127.0.0.1:27017/";
let mongodbObj = new MongoClient(url);

async function dbConnect() {
  await mongodbObj.connect();
  let db = mongodbObj.db("myProject");
  return db;
}

async function basicDetails() {
  let db = await dbConnect();
  let basicDetailCollection = db.collection("basicDetails");
  return basicDetailCollection;
}

//CURD

//create
app.post("/insertone", async (req, res) => {
  let basicDetailCollection = await basicDetails();

  let Student1 = await basicDetailCollection.insertOne({
    name: req.body.name,
    email: req.body.email,
  });

  res.send({ result: Student1 });
});

//update
app.put("/update/:id", async (req, res) => {
  let basicDetailCollection = await basicDetails();

  let updateResult = await basicDetailCollection.updateOne(
    { _id: new ObjectId(req.params.id) },
    {
      $set: {
        name: req.body.name,
        email: req.body.email,
      },
    }
  );

  res.send({ updateResult });
});

//read
app.get("/read", async (req, res) => {
  let basicDetailCollection = await basicDetails();

  let result = await basicDetailCollection.find({}).toArray();

  let mapresult = result.map((student) => {
    console.log(student.name);
    return student.name;
  });

  res.send({ result, mapresult });
});

//delete
app.delete("/deleteOne/:id", async (req, res) => {
  let basicDetailCollection = await basicDetails();

  let result = await basicDetailCollection.deleteOne({
    _id: new ObjectId(req.params.id),
  });

  res.send({ result });
});

app.listen(8000, () => {
  console.log("server is running on 8000");
});
