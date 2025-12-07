import Header from "../home/components/Header"
import Footer from "../home/components/Footer"
import LocationInfo from "./components/LocationInfo"
import LocationMap from "./components/LocationMap"

const Location = () => {

  return (
    <div>
      <Header />
        <h2 className="text-center py-6 font-bold text-3xl bg-[#f5f5f5f5]">Restoranlar</h2>
      <div className="container mx-auto px-4">
        <div className="my-12 flex gap-5 justify-center">
          <LocationInfo />
          <LocationMap />
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Location
