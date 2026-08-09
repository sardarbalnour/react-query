import { useQuery } from "@tanstack/react-query";

function HomePage() {
  const fetchUsers = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    return res.json();
  };

  const { isLoading, data } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
  console.log({ isLoading, data });

  return <div>HomePage</div>;
}

export default HomePage;
