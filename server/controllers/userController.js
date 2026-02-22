// Simulated Database (Table 1 - Users/HR Accounts)
let users = [
    {
      id: 1,
      name: "Hussain Haider",
      email: "hussainadmin",
      password: "admin",
      role: "ADMIN",
      is_active: true,
      created_at: "2026-01-01T00:00:00.000Z"
    },
    {
      id: 2,
      name: "Moeed Admin",
      email: "moeedadmin",
      password: "admin",
      role: "ADMIN",
      is_active: true,
      created_at: "2026-01-05T00:00:00.000Z"
    },
    {
      id: 3,
      name: "Hassan Admin",
      email: "hassanadmin",
      password: "admin",
      role: "ADMIN",
      is_active: true,
      created_at: "2026-02-15T00:00:00.000Z"
    }
  ];
  
  // Authenticate user (Mock login)
  export const authUser = (req, res) => {
    const { email, password } = req.body;
    // VERY Basic mock auth
    const user = users.find(u => u.email === email || u.name === email);
    
    if (user && password === "admin") { // We'll accept "admin" password for demo
      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: "mock-jwt-token"
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  };
  
  // Get all users
  export const getUsers = (req, res) => {
    res.json(users);
  };
  
  // Create user
  export const createUser = (req, res) => {
    const newUser = {
      id: users.length + 1,
      ...req.body,
      is_active: true,
      created_at: new Date().toISOString()
    };
    users.push(newUser);
    res.status(201).json(newUser);
  };
  
  // Delete user
  export const deleteUser = (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id));
    res.json({ message: "User access revoked" });
  };
