import { useEffect, useState } from "react";
import axios from "axios";

export default function useGithub() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.github.com/users/JonasMBAKOP")
      .then((res) => setUser(res.data))
      .catch(console.error);
  }, []);

  return user;
}