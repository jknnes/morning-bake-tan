import MainLayout from '../layouts/MainLayout'

function NotFound() {
  return (
    <MainLayout>

      <div className="py-16 text-center">

        <h2 className="text-6xl font-bold text-teal-700">
          404
        </h2>

        <h3 className="mt-4 text-2xl font-bold">
          Page Not Found
        </h3>

        <p className="mt-2 text-gray-600">
          The page you are looking for does not exist.
        </p>

      </div>

    </MainLayout>
  )
}

export default NotFound