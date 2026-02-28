import { IUser } from "@/app/model/user.model";
import { UserService } from "../services/user.service";

export const resolvers = {
  Query: {
    getAllUsers: async () => await UserService.getAllUsers(),
    getUserById: async (_: unknown, { id }: { id: string }) =>
      await UserService.getUserById(id),
  },
  Mutation: {
    createUser: async (_: unknown, args: IUser) =>
      await UserService.createUser(args),
    updateUser: async (_: unknown, args: IUser) =>
      await UserService.updateUser(args),
  },
};
