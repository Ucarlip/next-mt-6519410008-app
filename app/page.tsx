export default function Page() {
  return (
    <div className="flex flex-col justify-center h-full w-full pl-4">
      <p className="text-gray-400 text-3xl tracking-wide">
        Lets Work{" "}
        <span className="text-orange-500 font-medium">Together !</span>
      </p>
      <br />

      <h1 className="text-4xl font-bold mt-3 leading-[1.1]">
        Hi From <span className="text-orange-500">Phatsapong</span>, <br />
        Interactive Designer & <br />Fullstack 
        Web Developer
      </h1>

      <p className="text-gray-500 mt-8">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Cupiditate impedit consequatur at accusantium perferendis
        consectetur facilis maiores sapiente, repellendus quisquam qui
        sequi veritatis incidunt adipisci. Esse similique porro quam
        beatae?
      </p>

      <div className="flex gap-24 mt-16">
        <div>
          <h2 className="text-5xl text-orange-500">3 +</h2>
          <p className="text-gray-400 mt-2">
            Years of <br />
            Experience
          </p>
        </div>

        <div>
          <h2 className="text-5xl text-orange-500">10 +</h2>
          <p className="text-gray-400 mt-2">
            Projects <br />
            Completed
          </p>
        </div>
      </div>
    </div>
  );
}