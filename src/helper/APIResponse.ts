import { Response } from "express";

export const APIResponse = (
  res: Response,
  statusCode: number,
  message: string,
  payload: any = null  //default null like when no response
): void => {
  const status = statusCode >= 200 && statusCode < 300; 

  res.status(statusCode).json({
    status: status,
    message: message,
    data: status ? payload : null ,   
    error: status ? null : payload,    
  });
};