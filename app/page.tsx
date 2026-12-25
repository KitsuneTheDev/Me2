import Banner from './features/banner/components/Banner';
import Overview from './features/overview/components/Overview';

function Home() {
  return (
      <div className="home-main w-full h-fit">
        <section className="h-fit" id="banner">
          <Banner />
        </section>       
        <section className="h-screen" id="overview">
          <Overview />
        </section>       
        <section className="h-screen" id="projects">
          <h2 className="text-4xl">Projects</h2>  
        </section>       
        <section className="h-screen" id="notes">
          <h2 className="text-4xl">Notes</h2>  
        </section>       
      </div>
  );
}

export default Home;