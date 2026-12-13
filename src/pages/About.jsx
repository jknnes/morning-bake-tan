import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const photos = [
  {
    title: 'Team Meeting',
    image: '/images/about.jpeg',
  },
]

function About() {
  return (
    <MainLayout>

      <PageTitle
        title="About Us"
      />

      

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

      <div className="flex justify-center items-center gap-4 flex-wrap">
        <img src="images/about.jpeg" alt="" className="w-full cover-object max-w-xl"/>
      </div>
      

        <section className=" p-6 pt-25 ">
          <h3 className="text-xl font-bold text-amber-900">
            Morning Bake
          </h3>

          <p className="mt-3 text-gray-600">
            Location: Nakhon pathom, Thailand
          </p>
          <p className="mt-3 text-gray-600">
            Opening Hours: 09.00 - 17.00
          </p>
          <p className="mt-3 text-gray-600">
            Tel: 078-xxx-xxxx
          </p>
        </section>

      </div>

    </MainLayout>
  )
}

export default About