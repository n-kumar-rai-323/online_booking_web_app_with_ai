import type {Request, Response} from "express"

export function gethealth(_req:Request,res:Response){
    res.json({
        data: {status:"ok"}
    })
}