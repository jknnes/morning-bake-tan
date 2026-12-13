import PageTitle from '../components/PageTitle'
import MainLayout from '../layouts/MainLayout'

const photos = [
  {
    title: 'Team Meeting',
    image: '/images/home.jpeg',
  },
]

function Home() {
  return (
    <MainLayout>

        <h2 className="text-3xl font-bold text-amber-900 text-center mb-8">
       Wellcom to Morning Bake
      </h2>
      <hr />

      <section className="rounded-xl px-6 py-8 text-center">

                            <div className="flex justify-center items-center gap-4 flex-wrap">
        <img src="images/home.jpeg" alt="" className="w-full cover-object max-w-xl"/>
      </div>

        <p className="mx-auto mt-4 max-w-2xl
                      amber-900">
          Freshly baked bread and pastries, made with love every morning.
        </p>

        <a href="/products"><button className="mt-6 rounded-lg bg-amber-800
                           px-6 py-3 text-white
                           hover:bg-amber-600">
          Viwe Products
        </button></a>
      </section>
    </MainLayout>
  )
}

export default Home