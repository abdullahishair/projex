import type { MemberRole } from "@prisma/client"

export type CreateMemberBody ={
    name:string
    email:string
    password:string
    role:MemberRole
}
