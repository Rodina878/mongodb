import { Router } from "express";
import {creatbook,creatauthor,makecapped,makeindex ,insertt,inserttmulti,inseartlog,updatebook,bravenewworld,betweenn,searchingg,skippp,yearrint,excludeing,deletinggg,aggregiting2,aggregiting3,aggregiting4} from "./user.service.js";
const router=Router()


router.post("/collection/books" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await creatbook(db)
    return res.status(200).json({ result})
})

router.post("/authors" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const inserted = req.body;
    const result  = await creatauthor(db,req.body)
    return res.status(200).json({m:"author done",result})
})


router.post("/logs/capped" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await makecapped(db)
    return res.status(200).json({ result})
})

router.post("/books/index" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await makeindex(db)
    return res.status(200).json({ result})
})

router.post("/books" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const inserted = req.body;
    const result  = await insertt(db,req.body)
    return res.status(200).json({m:"insertion done",result})
})

router.post("/books/batch" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const inserted = req.body;
    const result  = await inserttmulti(db,req.body)
    return res.status(200).json({m:"insertion done",result})
})

router.post("/logs" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const inserted = req.body;
    const result  = await inseartlog(db,inserted)
    return res.status(200).json({ result})
})

router.patch("/books/batch" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const { title, nyear } = req.body;
    const result  = await updatebook(db,title,nyear)
    return res.status(200).json({ result})
})

router.get("/books/title" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const tit=req.query
    const result  = await bravenewworld(db,tit)
    return res.status(200).json({ result})
})


router.get("/books/year" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const { from, to } = req.query;
    const result  = await betweenn(db,from,to)
    return res.status(200).json({ result})
})


router.get("/books/genre" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const word = req.query.genre;
    const result  = await searchingg(db,word)
    return res.status(200).json({ result})
})


router.get("/books/skip-limit" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await skippp(db)
    return res.status(200).json({ result})
})

router.get("/books/year-integer" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await yearrint(db)
    return res.status(200).json({ result})
})

router.get("/books/exclude-genres" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await excludeing(db)
    return res.status(200).json({ result})
})

router.delete("/books/before-year" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const yyear =Number(req.query.year)
    const result  = await deletinggg(db,yyear)
    return res.status(200).json({m:"deleted succc", result})
})

router.get("/books/aggregate1" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await aggregiting(db)
    return res.status(200).json({ result})
})

router.get("/books/aggregate2" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await aggregiting2(db)
    return res.status(200).json({ result})
})

router.get("/books/aggregate3" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await aggregiting3(db)
    return res.status(200).json({ result})
})



router.get("/books/aggregate4" , async(req,res,next)=>{
    const db = req.app.locals.db;
    const result  = await aggregiting4(db)
    return res.status(200).json({ result})
})

export default router