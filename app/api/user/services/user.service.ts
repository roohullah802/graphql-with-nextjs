import { IUser, User } from "@/app/model/user.model";
import { throwGraphQlError } from "../../error/graphqlError";

export class UserService {
  public static async getAllUsers() {
    try {
      const user = await User.find();
      if (user.length === 0) {
        throwGraphQlError("User not found!", "NOT_FOUND", 404);
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  public static async getUserById(id: string) {
    try {
      const user = await User.findById(id);
      if (!user) {
        throwGraphQlError("User not found!", "NOT_FOUND", 404);
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  public static async createUser(payload: IUser) {
    try {
      const { name, email, password } = payload;
      if (!name && !email && !password) {
        throwGraphQlError(
          "Please enter required fields",
          "MISSING_FIELDS",
          400,
        );
      }
      const data = { name, email, password };
      const createdUser = await User.create(data);

      if (!createdUser) {
        throwGraphQlError("User creation failed", "CREATION_FAILED", 400);
      }

      return createdUser;
    } catch (error) {
      throw error;
    }
  }

  public static async updateUser(payload: IUser) {
    try {
      const { _id, name, email } = payload;
      if (!_id) {
        throwGraphQlError("please enter user id", "ID_MISSING", 404);
      }
      const updatedUser = await User.findByIdAndUpdate(
        _id,
        { name, email },
        { new: true },
      );

      if (!updatedUser) {
        throwGraphQlError("User not updated!", "UPDATE_FAILED", 400);
      }
      return updatedUser;
    } catch (error) {
      throw error;
    }
  }
}
