import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="text-4xl">Im Home Page</h1>
      <div className="mt-10 w-full flex flex-col justify-center items-center gap-4">
        <h1 className="text-2xl">Problems solved by Next.js</h1>
        <ul>
          <li>Full stack Solution</li>
          <li>File based routing</li>
          <li>Additonal features like router from next/navigation</li>
          <li>Optimized rendering</li>
          <li>Built-in CSS and Sass support, and support for any CSS-in-JS library</li>
          <li>API routes for backend functionality</li>
        </ul>
      </div>
    </div>
  );
}
