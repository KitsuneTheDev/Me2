import Banner from './ui/sections/Banner';

function Home() {
  return (
      <div className="home-main w-full h-fit">
        <section className="h-screen" id="banner">
          <Banner />
        </section>       
        <section className="h-screen" id="system-overview">
          <h2 className="text-4xl">System Overview</h2>
        </section>       
        <section className="h-screen" id="projects">
          <h2 className="text-4xl">Projects</h2>  
        </section>       
        <section className="h-screen" id="blog">
          <h2 className="text-4xl">Blog</h2>  
        </section>       
      </div>
  );
}

export default Home;