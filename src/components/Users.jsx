import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function Users() {
  const fetchUsers = () =>
    axios.get("https://jsonplaceholder.typicode.com/users");

  const { isLoading, isError, error, data, isFetching } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    // gcTime: 500000,
    // staleTime: 10 * 1000,
    // refetchOnMount: false,
    // refetchOnWindowFocus: false,
    // refetchInterval: 2 * 1000,
  });

  console.log({ isLoading, isError, error, data, isFetching });

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h3>Something went wrong! {error.message}</h3>;

  return (
    <div>
      {data.data.map((user) => (
        <h6 key={user.id}>{user.name}</h6>
      ))}
    </div>
  );
}

export default Users;
