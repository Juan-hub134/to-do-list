import Header from './assets/components/Herder'
import TaskStats from './assets/components/TaskStats'
import './App.css'

function App() {
  return (
    <body>
      <section>
        <Header />
        <main className='main'>
          <TaskStats />
        </main>
      </section>
    </body>
  )
}

export default App
