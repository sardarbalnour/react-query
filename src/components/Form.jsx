import { useAddPost } from "../hooks/mutations";

function Form() {
  const { mutate, isPending } = useAddPost();

  const clickHandler = () => {
    const data = { name: "sardar" };
    mutate(data, {
      onSuccess: (data) => console.log(data),
      onError: (error) => console.log(error.message),
    });
  };

  return (
    <div>
      Form
      <button onClick={clickHandler}>post</button>
      {isPending && <h3>Loading...</h3>}
    </div>
  );
}

export default Form;
