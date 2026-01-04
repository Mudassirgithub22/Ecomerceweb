import { jwtVerify } from "jose";

export default async function VerifyPage({ params }) {
  const { token } = use (params);
  console.log(token)

    return <h1>Email Verified </h1>;
 
 
}
