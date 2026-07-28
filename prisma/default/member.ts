import { hashPassword } from "../../src/modules/auth/utilities/hashPassword";

export const defaultMember ={
      email: "lokesh@gmail.com",
              password: await hashPassword("lokesh"),
              name: "lokesh",
}