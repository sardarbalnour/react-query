import { Link } from "react-router-dom";
import { useUserData } from "../hooks/queries";

function Users() {
  const { isLoading, isError, error, data, isFetching, refetch } =
    useUserData();

  console.log({ isLoading, isError, error, data, isFetching });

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
