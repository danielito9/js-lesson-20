import { Task } from "./components/Task/Task"
import data from "./db/data.json"
function App() {
  const {tasks} = data
  const random = ["https://avatars.mds.yandex.net/i?id=b0c5017cb64cdfd08d940f26192d4ef11ccbc9ae-7975524-images-thumbs&n=13","https://avatars.mds.yandex.net/i?id=913830e492279c46b79d8f83aeafbf317edacf08-5896019-images-thumbs&n=13","https://avatars.mds.yandex.net/i?id=8360cc01abdf19fe738728815bedf606bb501829-16972219-images-thumbs&n=13","https://avatars.mds.yandex.net/i?id=21fcbee71d670d4624e78c381633cfee2ef39741-16543803-images-thumbs&n=13","https://avatars.mds.yandex.net/i?id=aedf4b8e3586a638b3eea20b72070a93-4987708-images-thumbs&n=13"];
  const getRandomImg = () => {
    return random  [Math.floor(Math.random() * random.length)]
  }
  const handlClick = (task) => {alert(`Name:${task.title}, ID:${task.id}`)}
  return (
    <div className="taskWrapper">
      {
      tasks.map((item) => (
        <Task key={item.id} task={item} getRandomImg = {getRandomImg} handlClick = {handlClick} />
      ))
      }
    </div>
  )
}

export default App
