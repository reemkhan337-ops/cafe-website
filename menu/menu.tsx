
import Navbar from '../../components/Navbar'

export default function MenuPage(){
  return(
    <main className="min-h-screen bg-[#18110d] text-white">
      <Navbar />
      <div className="pt-40 px-8 lg:px-24">
        <h1 className="text-6xl font-bold mb-10">Luxury Menu</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {['Espresso','Latte','Cold Brew','Tea','Desserts','Bakery'].map((item, index)=>(
            <div key={index} className="glass p-8 rounded-3xl glow transition-all">
              <h3 className="text-3xl font-semibold mb-4">{item}</h3>
              <p className="text-neutral-300">Premium handcrafted specialties with artisan presentation.</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
