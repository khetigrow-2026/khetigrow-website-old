import bgVideo from "/video.mp4";

export default function VideoSection() {
  return (
    <section className="relative h-[80vh]">
      <video
        src={bgVideo}
        autoPlay
        muted
        loop
        className="w-full h-full object-cover brightness-75"
      ></video>
      <div className="absolute inset-0 flex items-center justify-center text-white text-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold">Technology Changing Farming</h2>
          <p className="mt-3 text-lg">Watch how agri-tech is transforming lives in India</p>
        </div>
      </div>
    </section>
  );
}
