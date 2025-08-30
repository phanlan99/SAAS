export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title">Xin chào Next.js 15 + DaisyUI 🎉</h2>
          <p>Đây là một card dùng DaisyUI.</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Bấm vào đây</button>
          </div>
        </div>
      </div>
    </main>
  )
}
