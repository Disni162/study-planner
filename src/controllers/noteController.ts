import { Response } from "express";
import Note from "../models/Note";
import "../models/subjectModel";
import { AuthRequest } from "../middleware/auth";



// CREATE NOTE

export const createNote = async (
  req: AuthRequest,
  res: Response
) => {

  try {

    const note = await Note.create({
      user: req.user?.sub,
      title: req.body.title,
      content: req.body.content,
      subject: req.body.subject || null
    } as any);


    res.status(201).json(note);


  } catch (error:any) {

    console.log(error);

    res.status(500).json({
      message:error.message
    });

  }

};






// GET NOTES

export const getNotes = async (
  req: AuthRequest,
  res: Response
) => {

  try {


  const notes = await Note.find({
  user:req.user?.sub
});


    res.json(notes);


  } catch(error:any){


    console.log(error);

    res.status(500).json({
      message:error.message
    });


  }

};







// UPDATE NOTE

export const updateNote = async (
  req: AuthRequest,
  res: Response
)=>{


try{


const note = await Note.findOneAndUpdate(

{
 _id:req.params.id,
 user:req.user?.sub
},

req.body,

{
 new:true
}

);



res.json(note);



}catch(error:any){


console.log(error);


res.status(500).json({
message:error.message
});


}



};








// DELETE NOTE

export const deleteNote = async (
req:AuthRequest,
res:Response
)=>{


try{


await Note.findOneAndDelete({

_id:req.params.id,
user:req.user?.sub

});



res.json({

message:"Note deleted"

});



}catch(error:any){


console.log(error);


res.status(500).json({

message:error.message

});


}



};