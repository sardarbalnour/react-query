import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function HomePage() {
  const fetchUsers = () =>
    axios.get("https://jsonplaceholder.typicode.com/users");

  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  console.log({ isLoading, isError, error, data });

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h3>Something went wrong! {error.message}</h3>;

  return <div>HomePage</div>;
}

export default HomePage;
