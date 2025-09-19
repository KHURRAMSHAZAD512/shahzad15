import Image from "next/image";

export default function ProjectsPage() {
  return (
    <main>
      <h1>My Projects</h1>
      <div className="grid">
        <div>
          <h3>Project 1</h3>
          <Image src="/khurram.jpg" alt="Project 1" width={100} height={100} />
        </div>
        <div>
          <h3>Project 2</h3>
          <Image src="/khurram.jpg" alt="Project 2" width={100} height={100} />
        </div>
        <div>
          <h3>Project 3</h3>
          <Image src="/khurram.jpg" alt="Project 3" width={100} height={100} />
        </div>
      </div>
    </main>
  )
}
