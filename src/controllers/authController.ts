import { Request, Response } from "express";
import bcrypt from "bcryptjs";

import {
  IUser,
  UserModel,
  UserRole
} from "../models/userModel";

import {
  signAccessToken,
  signRefreshToken
} from "../utils/token";

import { AuthRequest } from "../middleware/auth";
import cloudinary from "../config/cloudinary";




// REGISTER USER

export const createUser = async (
  req: Request,
  res: Response
) => {

  const { name, email, password, roles } = req.body;

  try {

    const exUser = await UserModel.findOne({ email });

    if (exUser) {
      return res.status(400).json({
        message: "User already exists..!"
      });
    }


    const salt = bcrypt.genSaltSync(10);

    const hashedPassword = bcrypt.hashSync(
      password,
      salt
    );


    const finalRoles =
      roles &&
        Array.isArray(roles) &&
        roles.length > 0
        ? roles
        : [UserRole.STUDENT];


    const newUser = new UserModel({
      name,
      email,
      password: hashedPassword,
      roles: finalRoles,
      approved: true
    });


    const savedUser = await newUser.save();


    return res.status(201).json({

      message:
        "User registration successfully..!",

      data: {

        id: savedUser._id,

        name: savedUser.name,

        email: savedUser.email,

        roles: savedUser.roles,

        approved: savedUser.approved

      }

    });


  } catch (err) {

    console.error(err);

    return res.status(500).json({

      message:
        "Internal server error while creating user..!"

    });

  }

};





// LOGIN USER

export const login = async (
  req: Request,
  res: Response
) => {


  const { email, password } = req.body;


  try {


    const user: IUser | null =
      await UserModel.findOne({ email });



    if (!user) {

      return res.status(401).json({

        message:
          "Invalid credentials..!"

      });

    }



    const isValid =
      await bcrypt.compare(
        password,
        user.password
      );



    if (!isValid) {

      return res.status(401).json({

        message:
          "Invalid credentials..!"

      });

    }



    const accessToken =
      signAccessToken(user);


    const refreshToken =
      signRefreshToken(user);



    return res.status(200).json({

      message:
        "Login successful",


      data: {

        id: user._id,

        name: user.name,

        email: user.email,

        roles: user.roles,

        accessToken,

        refreshToken

      }

    });



  } catch (err) {


    console.error(err);


    return res.status(500).json({

      message:
        "Internal server error while login..!"

    });


  }

};





// GET MY DETAILS

export const getMyDetails = async (
  req: AuthRequest,
  res: Response
) => {


  try {


    if (!req.user) {

      return res.status(401).json({

        message:
          "Unauthorized"

      });

    }



    const user =
      await UserModel
        .findById(req.user.sub)
        .select("-password");



    if (!user) {

      return res.status(404).json({

        message:
          "User not found"

      });

    }



    const {
      _id,
      name,
      email,
      roles,
      approved,
      profileImage,
      createdAt
    } = user;



    return res.status(200).json({

      message:
        "User details fetched",


      data: {

        id: _id,

        name,

        email,

        roles,

        approved,

        profileImage,

        createdAt

      }

    });



  } catch (err) {


    console.error(err);


    return res.status(500).json({

      message:
        "Internal server error while fetching user..!"

    });


  }

};


// UPDATE PROFILE IMAGE


export const updateProfileImage = async (
  req: AuthRequest,
  res: Response
) => {

  try {

    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }


    if (!req.file) {
      return res.status(400).json({
        message: "Please select an image"
      });
    }


    const uploadResult = await new Promise<any>(
      (resolve, reject) => {

        const stream =
          cloudinary.uploader.upload_stream(
            {
              folder: "smart-study-profile"
            },

            (error, result) => {

              if (error) {
                reject(error);
              }
              else {
                resolve(result);
              }

            }
          );


        stream.end(req.file!.buffer);

      }
    );


    const updatedUser =
      await UserModel.findByIdAndUpdate(

        req.user.sub,

        {
          profileImage:
            uploadResult.secure_url
        },

        {
          new: true
        }

      ).select("-password");


    return res.status(200).json({

      message:
        "Profile image updated successfully",

      data: updatedUser

    });


  } catch (error) {

    console.log(error);

    return res.status(500).json({

      message:
        "Image upload failed"

    });

  }

};