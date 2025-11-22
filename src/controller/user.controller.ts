import { Request, Response } from "express";
import { handleValidationError } from "../helper/validationResponse.js";
import prisma from "../utils/db.config.js";
import { APIResponse } from "../helper/APIResponse.js";
import bcrypt from "bcrypt";
import { date } from "joi";
import {userValidation,userCreationValidation} from "../validation/user.validation.js";

const saltRound = 10;

const UserController = {
  createUser: async (req:Request,res:Response) => {

    const {error} = userCreationValidation.validate(req.body)

    if(error){
      handleValidationError(error,res)
    }

    try {
      
      const {name,email,password} = req.body;
      
      const existingUser = await prisma.user.findFirst(
        {
          where:{
            email
          }
        }
      )
      
      if(existingUser){
        return APIResponse(res,400,"User already exist with this email",{email:existingUser.email})
      }
      
      const hashPassword = await bcrypt.hash(password,saltRound)
      
      const newUser = await prisma.user.create(
        {
          data:{
            name,
            email,
            password:hashPassword
          },
          select : {id:true,name:true,email:true,createdAt:true,updatedAt:true}
        },
      )
      
      // const { password:_password, ...Data } = newUser;
      
      if(newUser){
        return APIResponse(res,201,"User Create Successuly",newUser)
      }
      
    } catch (error) {
      console.error("Error while creating a user",error)
      return APIResponse(res,500,"Error while creating a user",error)
    }


    
  },

  getUser: async (req: Request, res: Response) => {


    try {

      //get data from req body
      const findUser = await prisma.user.findUnique({
        where: {
          id: parseInt(req.params.id),
        },
        select: { id: true, email: true, name: true, createdAt: true },
      });

      if(!findUser){
         return APIResponse(res, 404, "User not exist", null);
      }

      return APIResponse(res, 200, "get User Successfully", findUser);

    } catch (error) {
      return APIResponse(res, 500, "Error while geting User", error);
    }
  },

  getAllUser: async (req: Request, res: Response) => {

    try {

      //get data from req body

      const findUsers = await prisma.user.findMany(
        {
            select: { id: true, email: true, name: true, createdAt: true },
        }
      );

      if(!findUsers || findUsers.length == 0){
         return  APIResponse(res, 404, "User not exist", null);
      }

      return APIResponse(res, 200, "get All User Successfully", findUsers);

    } catch (error) {
      return APIResponse(res, 500, "Error while getting all User", error);
    }
  },

  UpdateUser: async (req: Request, res: Response) => {

    //validate User
    const { error } = userValidation.validate(req.body);

    if (error) {
     return handleValidationError(error, res);
    }

    try {

      //get data from req body
      const { name, email } = req.body;

      
      const UpdateUsers = await prisma.user.update(
        {
            where: {
                id: parseInt(req.params.id),
              },
              data: {
                name: name,    
                email: email,  
                updatedAt: new Date(),
              },
              select: {
                id: true,
                name: true,
                email: true,
              },
        }
      );

      if(!UpdateUsers){
        return  APIResponse(res, 404,    `User which id  ${req.params.id} is not update `, null);
      }

      return APIResponse(res, 200, " User Update Successfully", UpdateUsers);

    } catch (error) {
        return APIResponse(res, 500, "Error while Updating User", error);
    }
  },

  deleteUser: async (req: Request, res: Response) => {

    try {

      //get data from req body
      const findAndDeleteUser = await prisma.user.delete({
        where: {
          id: parseInt(req.params.id),
        },
        select: { id: true, email: true, name: true },
      });

      if(!findAndDeleteUser){
          return  APIResponse(res, 404,    `User which id  ${req.params.id} is not update `, null);
      }

      return APIResponse(res, 200, "User deleted Successfully", findAndDeleteUser);

    } catch (error) {
      return APIResponse(res, 500, "Error while deleteing User", error);
    }
  },
  

};

export default UserController;
