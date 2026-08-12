import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAddPost } from "../hooks/mutations";

function Form() {
  const queryClient = useQueryClient();

  const queryKey = ["all-posts"];
  const queryFn = () =>
    fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
      res.json()
    );
  const { data, isPending } = useQuery({ queryKey, queryFn });
  console.log(data);

  const { mutate, isPending: isMutating } = useAddPost();

  const clickHandler = () => {
    const data = { name: "sardar" };
    mutate(data, {
      onSuccess: (data) => {
        console.log(data);
        queryClient.invalidateQueries({ queryKey: ["all-posts"] });
      },
      onError: (error) => console.log(error.message),
    });
  };

  return (
    <div>
      Form
      <button onClick={clickHandler}>post</button>
      {isMutating && <h3>Loading...</h3>}
    </div>
  );
}

export default Form;
