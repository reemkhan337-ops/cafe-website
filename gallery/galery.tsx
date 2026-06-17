
import Navbar from '../../components/Navbar'

export default function Gallery(){
  const images = [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop'
  ]

  return(
    <main className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="pt-40 px-8 lg:px-24">
        <h1 className="text-6xl font-bold mb-14">Gallery</h1>
        <div className="columns-1 md:columns-3 gap-6">
          {images.map((img, i)=>(
            <img key={i} src={img} className="mb-6 rounded-3xl hover:scale-[1.02] transition-all"/>
          ))}
        </div>
      </div>
    </main>
  )
}
