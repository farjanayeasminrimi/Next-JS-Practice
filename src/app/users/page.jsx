import User from "@/components/User/User";

const UserCards = async () => {
  const userRes = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await userRes.json();
  console.log(users);

  return (
    <div className="grid grid-cols-4 gap-4">
      {users.map((user) => (
        <User user={user} key={user.id}></User>
      ))}
    </div>
  );
};

export default UserCards;
