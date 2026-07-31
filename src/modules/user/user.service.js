import { getDb } from "../../DB/connection.db.js";
export const creatbook = async (db) => { 
 
  const collections = await db.listCollections({ name: "books" }).toArray();  
  if (collections.length > 0) {
    return { message: "Collection already exists", collection: "books" };
  }


  await db.createCollection("books", {
    validator: { 
      $and: [ 
        { title: { $type: "string" } }, 
        { title: { $ne: "" } } 
      ] 
    }
  });

  return { message: "Collection created successfully", collection: "books" };
};


export const creatauthor =async(db,inserted)=>{
  const res = await db.collection("authors").insertOne(inserted)
  return  res
}

export const makecapped =async(db)=>{
    try {
    await db.createCollection("logs", { capped: true, size: 1024*1024 });
    return { message: "Capped collection created successfully", collection: "logs" };
  } catch (err) {

    return { message: "collection exist already", error: err.message };
  }
};

export const makeindex =async(db)=>{
  const res = await db.collection("books").createIndex({title:1})
  return  res
}

export const insertt =async(db,inserted)=>{
  const res = await db.collection("books").insertOne(inserted)
  return  res
}

export const inserttmulti =async(db,inserted)=>{
  if(inserted.length<3){
    throw new Error("You must insert at least 3 books ");
  }  

  const res = await db.collection("books").insertMany(inserted)
  return  res
}

export const inseartlog =async(db,inserted)=>{
  const res = await db.collection("books").insertOne(inserted)
  return  res
}

export const updatebook =async(db,title,nyear)=>{
  const res = await db.collection("books").updateMany(
    { title: title },         
    { $set: { year: nyear } }
  );
  return  res
}

export const bravenewworld=async(db,tit)=>{
  const res = await db
    .collection("books")
    .find({ title: tit })
    .toArray();

  return  res
}

export const betweenn =async(db,from,to)=>{
  const res = await db.collection("books").find({
    year: { $gte: Number(from), $lte: Number(to) }
  }).toArray();
  return  res
}

export const searchingg =async(db,word)=>{
 const res = await db.collection("books").find({ genre: word }).toArray();
  return  res
}

export const skippp =async(db)=>{
  const res = await db.collection("books").find().sort({ year: -1 }).skip(2).limit(3).toArray();
  return  res
}

export const yearrint =async(db)=>{
  const res = await db.collection("books").find({year:{$type:"int"} }).toArray();
  return  res
}

export const excludeing =async(db)=>{
  const res = await db.collection("books").find({genre:{$nin:["Horror", "Science Fiction"] } }).toArray();
  return  res
}

export const deletinggg =async(db,yyear)=>{
  const res = await db.collection("books").deleteMany({ year: { $lt: yyear } });
  return res;
}

export const aggregiting =async(db)=>{
  const res = await db.collection("books")
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } }
    ])
    .toArray();
  return res;
};


export const aggregiting2 =async(db)=>{
  const res = await db.collection("books")
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } }
    ])
    .toArray();
  return res;
};


export const aggregiting3 =async(db)=>{
  const res = await db.collection("books")
    .aggregate([{$unwind: "$genres"}])
   
    .toArray();
  return res;
};

export const aggregiting4 =async(db)=>{
  const res = await db.collection("logs").aggregate([
    { $lookup: { from: "books", localField: "book_id", foreignField: "_id", as: "book_details" } }
  ]).toArray();
  return res;
};