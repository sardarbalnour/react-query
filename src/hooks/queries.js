import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const useUserData = () => {
  const fetchUsers = () =>
    axios.get("https://jsonplaceholder.typicode.com/users");

  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    enabled: false,
  });
};

const useUserDetails = (id) => {
  const fetchUserDetails = ({ queryKey }) => {
    return axios.get(
      `https://jsonplaceholder.typicode.com/users/${queryKey[1]}`
    );
  };

  return useQuery({
    queryKey: ["users", id],
    queryFn: fetchUserDetails,
  });
};

export { useUserData, useUserDetails };
