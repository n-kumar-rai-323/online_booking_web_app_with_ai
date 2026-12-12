import type { Request, Response } from "express"
import { checkDatabase } from "../config/database.js"


export function gethealth(_req: Request, res: Response) {
    res.json({
        data: {
            status: "ok",
            uptime: Math.round(process.uptime())

        }
    })
}

export const checkDb = async (_req: Request, res: Response): Promise<void> => {
    try {
        await checkDatabase();

        res.json({
            data: {
                database: "ok"
            }
        })
    } catch {
        res.status(503).json({message: "Database Not Connected." })
    }
}



// export class HealthController{
//     check = (_req:Request,res:Response): void=>{
//         res.json({
//             data: {
//                 status: "ok"
//             }
//         })
//     }
// }