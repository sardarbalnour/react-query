import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();

  const fetchUserDetails = ({ queryKey }) => {
    return axios.get(
      `https://jsonplaceholder.typicode.com/users/${queryKey[1]}`
    );
  };

  const { data } = useQuery({
    queryKey: ["users", id],
    queryFn: fetchUserDetails,
  });
  console.log(data);

  return <div>UserDetail-{id}</div>;
}

export default UserDetail;
