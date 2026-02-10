const Task = require("../models/Task");

exports.createTask = async (req, res, next) => {
 try {
   const task = await Task.create({
  ...req.body,
  user: req.userId
});


   res.status(201).json(task);
 } catch (error) {
   next(error);
 }
};

exports.getTasks = async (req, res, next) => {
 try {
   const { search } = req.query;

   const query = {
     user: req.userId,
     ...(search && {
       title: { $regex: search, $options: "i" }
     })
   };

   const tasks = await Task.find(query).sort({ createdAt: -1 });

   res.json(tasks);
 } catch (error) {
   next(error);
 }
};

exports.updateTask = async (req, res, next) => {
 try {
   const task = await Task.findOneAndUpdate(
     { _id: req.params.id, user: req.userId },
     req.body,
     { new: true }
   );

   res.json(task);
 } catch (error) {
   next(error);
 }
};

exports.deleteTask = async (req, res, next) => {
 try {
   await Task.findOneAndDelete({
     _id: req.params.id,
     user: req.userId
   });

   res.json({ message: "Task deleted" });
 } catch (error) {
   next(error);
 }
};
