import Student from "../models/Student.js";

// POST /api/students
export async function addStudent(req, res) {
  try {
    const { name, email, phone, address } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({ message: "Name, email, and phone are required" });
    }

    const studentExists = await Student.findOne({ email });
    if (studentExists) {
      return res.status(400).json({ message: "Student already exists" });
    }

    const student = await Student.create({ name, email, phone, address });
    return res.status(201).json(student);
  } catch (error) {
    return res.status(500).json({ message: "Server error adding student" });
  }
}

// GET /api/students
export async function getStudents(req, res) {
  try {
    const students = await Student.find({}).sort({ joinedDate: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching students" });
  }
}

// GET /api/students/:id
export async function getStudentById(req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    return res.status(200).json(student);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching student" });
  }
}

// PUT /api/students/:id
export async function updateStudent(req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    student.name = req.body.name ?? student.name;
    student.email = req.body.email ?? student.email;
    student.phone = req.body.phone ?? student.phone;
    student.address = req.body.address ?? student.address;

    const updated = await student.save();
    return res.status(200).json(updated);
  } catch (error) {
    return res.status(500).json({ message: "Server error updating student" });
  }
}

// DELETE /api/students/:id
export async function deleteStudent(req, res) {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    await student.deleteOne();
    return res.status(200).json({ message: "Student removed" });
  } catch (error) {
    return res.status(500).json({ message: "Server error deleting student" });
  }
}
