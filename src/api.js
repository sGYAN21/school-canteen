import { v4 as uuidv4 } from "uuid";

// Initial Seed Data
const INITIAL_SNACKS = [
  { id: "1", name: "Samosa", price: 15, ordersCount: 0 },
  { id: "2", name: "Patties", price: 20, ordersCount: 0 },
  { id: "3", name: "Cold Coffee", price: 40, ordersCount: 0 },
  { id: "4", name: "Sandwich", price: 35, ordersCount: 0 },
  { id: "5", name: "Chips", price: 10, ordersCount: 0 },
];

const INITIAL_STUDENTS = [
  { id: "st-1", name: "Rahul Kumar", referralCode: "RAHUL123", totalSpent: 0 },
  { id: "st-2", name: "Priya Sharma", referralCode: "PRIYA456", totalSpent: 0 },
];

const INITIAL_ORDERS = [];

// Helper to simulate network latency
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

const getStorageItem = (key, initialValue) => {
  const item = localStorage.getItem(key);
  if (item) {
    return JSON.parse(item);
  }
  localStorage.setItem(key, JSON.stringify(initialValue));
  return initialValue;
};

const setStorageItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const api = {
  getSnacks: async () => {
    await delay();
    return getStorageItem("canteen_snacks", INITIAL_SNACKS);
  },

  getStudents: async () => {
    await delay();
    return getStorageItem("canteen_students", INITIAL_STUDENTS);
  },

  getStudentById: async (id) => {
    await delay();
    const students = getStorageItem("canteen_students", INITIAL_STUDENTS);
    const student = students.find((s) => s.id === id);
    if (!student) throw new Error("Student not found");
    
    const orders = getStorageItem("canteen_orders", INITIAL_ORDERS);
    const studentOrders = orders.filter((o) => o.studentId === id).sort((a, b) => new Date(b.date) - new Date(a.date));
    
    return { ...student, orders: studentOrders };
  },

  createStudent: async (data) => {
    await delay();
    const students = getStorageItem("canteen_students", INITIAL_STUDENTS);
    const newStudent = {
      id: uuidv4(),
      name: data.name,
      referralCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
      totalSpent: 0,
    };
    students.push(newStudent);
    setStorageItem("canteen_students", students);
    return newStudent;
  },

  createOrder: async (data) => {
    await delay();
    const { studentId, snackId, quantity } = data;
    
    const snacks = getStorageItem("canteen_snacks", INITIAL_SNACKS);
    const students = getStorageItem("canteen_students", INITIAL_STUDENTS);
    const orders = getStorageItem("canteen_orders", INITIAL_ORDERS);

    const snackIndex = snacks.findIndex((s) => s.id === snackId);
    const studentIndex = students.findIndex((s) => s.id === studentId);

    if (snackIndex === -1) throw new Error("Snack not found");
    if (studentIndex === -1) throw new Error("Student not found");

    const snack = snacks[snackIndex];
    const student = students[studentIndex];
    const amount = snack.price * quantity;

    const newOrder = {
      id: uuidv4(),
      studentId,
      snackId,
      snackName: snack.name,
      quantity,
      payableAmount: amount,
      date: new Date().toISOString(),
    };

    // Update ordersCount in snacks and totalSpent in students
    snacks[snackIndex] = { ...snack, ordersCount: snack.ordersCount + quantity };
    students[studentIndex] = { ...student, totalSpent: student.totalSpent + amount };
    orders.push(newOrder);

    setStorageItem("canteen_snacks", snacks);
    setStorageItem("canteen_students", students);
    setStorageItem("canteen_orders", orders);

    return newOrder;
  },
};
