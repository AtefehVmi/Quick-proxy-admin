import UserPanel from "@/modules/Users/UserPanel";

export const metadata = {
  title: "Users | FastProxy.gg Admin",
};

async function Users() {
  return <UserPanel />;
}

export default Users;
