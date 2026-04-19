import Link from "next/link";

const UserCard = async ({ params }) => {
  const { userId } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  const data = await res.json();
  console.log(data);
  return (
    <div>
      <h1>user id card</h1>
      <span>{data.name}</span> <br />
      <span>{data.email}</span> <br />
      <Link href="/users">Go Home</Link>
    </div>
  );
};

export default UserCard;
