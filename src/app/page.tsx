
import Image from "next/image";

export default function HomePage() {
  return (
    <main>
      <h1>Hi, I'm khurram shahzad</h1>
      <p>Welcome to my portfolio website.</p>
      <Image src="/khurram.jpg" alt="My Profile" width={100} height={100} className="profile-pic"/>
    </main>
  )
}
