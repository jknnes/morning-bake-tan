import MainLayout from '../layouts/MainLayout'

function NotFound() {
  return (
    <MainLayout>

      <div className="py-16 text-center">

        <h2 className="text-6xl font-bold text-amber-700">
          404
        </h2>

        <h3 className="mt-4 text-2xl font-bold">
          ไม่พบข้อมูล
        </h3>

        <a href="/"><button className="mt-6 rounded-lg bg-amber-800
                           px-6 py-3 text-white
                           hover:bg-amber-600">
          กลับไปยังหน้าหลัก
        </button></a>

      </div>

    </MainLayout>
  )
}

export default NotFound