const User = require("../models/User");
const Employee = require("../models/Employee");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cloudinary = require("../config/cloudinary");

module.exports = {

  Query: {

    login: async (_, { username, password }) => {

      const user = await User.findOne({
        $or: [{ username: username }, { email: username }]
      });

      if (!user) throw new Error("User not found");

      const valid = await bcrypt.compare(password, user.password);

      if (!valid) throw new Error("Invalid password");

      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return { token, user };
    },

    getAllEmployees: async () => {
      return await Employee.find();
    },

    searchEmployeeById: async (_, { id }) => {
      const employee = await Employee.findById(id);
      if (!employee) throw new Error("Employee not found");
      return employee;
    },

    searchEmployee: async (_, { designation, department }) => {

      const filter = {};

      if (designation) filter.designation = designation;
      if (department) filter.department = department;

      return await Employee.find(filter);
    }
  },

  Mutation: {

    signup: async (_, { username, email, password }) => {

      const existingUser = await User.findOne({
        $or: [{ username }, { email }]
      });

      if (existingUser)
        throw new Error("User already exists");

      const hashed = await bcrypt.hash(password, 10);

      const user = new User({
        username,
        email,
        password: hashed
      });

      return await user.save();
    },

    addEmployee: async (_, args) => {

      try {
        let photoUrl = null;

        // Upload image to Cloudinary if provided
        if (args.employee_photo) {

          const uploadResponse = await cloudinary.uploader.upload(
            args.employee_photo,
            {
              folder: "comp3133_assignment1_employees"
            }
          );

          photoUrl = uploadResponse.secure_url;
        }

        const employee = new Employee({
          ...args,
          employee_photo: photoUrl
        });

        return await employee.save();

      } catch (error) {
        throw new Error(error.message);
      }
    },

    updateEmployee: async (_, { id, ...rest }) => {

      const updated = await Employee.findByIdAndUpdate(
        id,
        { ...rest, updated_at: new Date() },
        { new: true }
      );

      if (!updated) throw new Error("Employee not found");

      return updated;
    },

    deleteEmployee: async (_, { id }) => {

      const deleted = await Employee.findByIdAndDelete(id);

      if (!deleted) throw new Error("Employee not found");

      return "Employee Deleted Successfully";
    }

  }
};