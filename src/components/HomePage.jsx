import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function HomePage() {
  const fetchUsers = () =>
    axios.get("https://jsonplaceholder.typicode.com/users");

  const { isLoading, data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
  console.log({ isLoading, data });

  return <div>HomePage</div>;
}

export default HomePage;
