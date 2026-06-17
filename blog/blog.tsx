
import Navbar from '../../components/Navbar'

export default function Blog(){
  return(
    <main className="bg-[#121212] min-h-screen text-white">
      <Navbar />
      <div className="pt-40 px-8 lg:px-24">
        <h1 className="text-6xl font-bold mb-14">Coffee Journal</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {[1,2,3].map((i)=>(
            <div key={i} className="glass rounded-3xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop" className="h-72 w-full object-cover"/>
              <div className="p-6">
                <p className="text-caramel uppercase tracking-[0.2em] text-sm">Lifestyle</p>
                <h3 className="text-2xl font-semibold mt-3">The Art of Slow Coffee Moments</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
