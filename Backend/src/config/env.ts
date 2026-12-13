import "dotenv/config"
import { error } from "node:console"

// function required(name:string):string {
//     const value = process.env[name];
//     if (!value) {
//         throw new Error(`Missing environment variable: ${name}`);
//     }
//     return value;
// }


const NODE_ENVS = ["development", "production", "test"] as const

type NodeEnv = (typeof NODE_ENVS)[number]

const readPort = (): Number => {
    const port = Number(process.env.PORT ?? 5000)
    if (!Number.isInteger(port) && port <= 0) {
        throw new Error("Port not found error.")
    }

    return port
}


const readNodeEnv = (): NodeEnv => {
    const value = process.env.NODE_ENV ?? "development";
    if (!NODE_ENVS.includes(value as NodeEnv)) {
        throw new Error(`NODE_ENV wrong: ${NODE_ENVS.join("/")}`)
    }

    return value as NodeEnv
}

const readRequired = (name: string): string => {
    const value = process.env[name]
    if (!value) {
        throw new Error(`${name} empty... not found`)
    }
    return value

}


export const env = {
    PORT: readPort(),
    NODE_ENVS: readNodeEnv(),
    DATABASE_URL: readRequired("DATABASE_URL"),
    MONGODB_URL: readRequired("MONGODB_URL")

}















// export const env = {
//     PORT: Number(process.env.PORT ?? 5000),
//     CLIENT_URL: required("CLIENT_URL"),
//     NODE_ENV: process.env.NODE_ENV ?? "development"
// } as const








