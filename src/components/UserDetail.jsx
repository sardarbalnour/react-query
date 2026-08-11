import { useParams } from "react-router-dom";
import { useUserDetails } from "../hooks/queries";

function UserDetail() {
  const { id } = useParams();

  const { data } = useUserDetails(id);
  console.log(data);

  return <div>UserDetail-{id}</div>;
}

export default UserDetail;
