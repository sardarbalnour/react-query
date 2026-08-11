import { useMutation } from "@tanstack/react-query";

const useAddPost = () => {
  const mutationFn = (data) => {
    return fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify(data),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    }).then((response) => response.json());
  };

  return useMutation({ mutationFn });
};

export { useAddPost };
