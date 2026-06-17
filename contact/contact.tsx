
import Navbar from '../../components/Navbar'

export default function Contact(){
  return(
    <main className="bg-[#18110d] min-h-screen text-white">
      <Navbar />
      <div className="pt-40 px-8 lg:px-24 grid lg:grid-cols-2 gap-14">
        <div>
          <h1 className="text-6xl font-bold mb-8">Contact Us</h1>
          <p className="text-neutral-300 leading-8">
            Visit Velvet Brew Café for immersive artisan coffee, warm moments, and Scandinavian-inspired luxury ambiance.
          </p>
        </div>

        <form className="glass p-10 rounded-[2rem]">
          <div className="grid gap-6">
            <input placeholder="Name" className="bg-black/30 p-4 rounded-xl"/>
            <input placeholder="Email" className="bg-black/30 p-4 rounded-xl"/>
            <textarea placeholder="Message" className="bg-black/30 p-4 rounded-xl h-40"></textarea>
            <button className="bg-caramel text-black py-4 rounded-full font-bold">Send Message</button>
          </div>
        </form>
      </div>
    </main>
  )
}
