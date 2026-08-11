import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router-dom";

function Users() {
  const fetchUsers = () =>
    axios.get("https://jsonplaceholder.typicode.com/users");

  const { isLoading, isError, error, data, isFetching, refetch } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
    // gcTime: 500000,
    // staleTime: 10 * 1000,
    // refetchOnMount: false,
    // refetchOnWindowFocus: false,
    // refetchInterval: 2 * 1000,
    enabled: false,
  });

  console.log({ isLoading, isError, error, data, isFetching });

  // if (isLoading) return <h1>Loading...</h1>;
  // if (isError) return <h3>Something went wrong! {error.message}</h3>;

  return (
    <div>
      <button onClick={refetch}>Fetch</button>
      {isLoading && isFetching && <h2>Loading...</h2>}
      {data?.data.map((user) => (
        <Link to={`/users/${user.id}`} key={user.id}>
          <h6>{user.name}</h6>
        </Link>
      ))}
    </div>
  );
}

export default Users;
