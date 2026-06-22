import { Document, model, Schema } from "mongoose";


export enum UserRole {

  ADMIN = "ADMIN",

  STUDENT = "STUDENT",

  MANAGER = "MANAGER"

}



export interface IUser extends Document {

  name: string;

  email: string;

  password: string;

  roles: UserRole[];

  approved: boolean;

  profileImage: string;

  createdAt: Date;

  updatedAt: Date;

}




const userSchema = new Schema<IUser>(

  {

    name: {

      type: String,

      required: true

    },


    email: {

      type: String,

      required: true,

      unique: true

    },


    password: {

      type: String,

      required: true

    },


    roles: {

      type: [String],

      enum: Object.values(UserRole),

      default: [UserRole.STUDENT]

    },


    approved: {

      type: Boolean,

      default: true

    },


    profileImage: {

      type: String,

      default: ""

    }


  },


  {

    timestamps: true

  }

);




export const UserModel = model<IUser>(

  "user_details",

  userSchema

);