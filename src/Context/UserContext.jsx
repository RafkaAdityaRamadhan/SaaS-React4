import { createContext, useState } from "react";

const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Rafka",
    email: "rafka@email.com",
    isLoggedIn: true
  });

  function login() {
    setUser({
      name: "Rafka",
      email: "rafka@email.com",
      isLoggedIn: true
    });
  }

  function logout() {
    setUser({
      name: "",
      email: "",
      isLoggedIn: false
    });
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export { UserContext, UserProvider };