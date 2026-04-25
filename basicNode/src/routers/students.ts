import { Message } from './../../node_modules/esbuild/lib/main.d';
import express from "express";
import { studentModel } from "../models/student.js";
const router = express.Router()



router.get('/',async(req,res)=>{
    try{
        const students = await studentModel.find()
        res.send(students)
    }catch (error){
        res.status(500).send({message:"Error fetching students"})
    } 
})
router.get('/:id',async(req,res)=>{
    try{
        const student = await studentModel.findById()
        res.send(student)
        if(!student){
            res.send(404)
        }
    }catch(error){
            res.status(500).send({message:"error fetching student"})
        
    }
})

router.post('/',async(req,res)=>{
    try{
         const data = req.body
    console.log({data})
    const newStudent = await studentModel.create(data)
    newStudent.save()
    res.status(201).send(newStudent)

    }catch(err){
        res.status(500).send(err.Message)
    }
   
})

router.put('/:id',async(req,res)=>{
    const id= req.params.id
    const data= req.body
    const student = await studentModel.findByIdAndUpdate(id, data ,{new: true})
    if(!student){
      return  res.status(404).send("user not found")
    }else{res.send(student)}
})
router.delete('/:id',async(req,res)=>{
    const id=req.params.id
    const student = await studentModel.findByIdAndDelete(id)
    if(!student){
        return res.send("already not exist")
    }
    res.status(200).send("Ok")
})

export default router