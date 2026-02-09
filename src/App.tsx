import './App.css'
import MemberCard from './MemberCard'

function App() {
  const activities: string[] = ["Web Development", "Data Structures", "Networking"];

  return (
    <>
      <h1>Club Member Dashboard</h1>
      <hr />
      <h2>Member List</h2>
      <MemberCard
        name='Simon Riley'
        course='Computer Science'
        status='Active'
        email='membermail@here.com'
        phone='0912 345 6789'
      />
      <ul>
        {activities.map((activity, index) => (
        <li key={index}>{activity}</li>
        ))}
      </ul>
      <hr />
      <MemberCard
        name='Kate Laswell'
        course='Information Technology'
        status='Active'
        email='membermail@here.com'
        phone='0912 345 6789'
      />
      <ul>
        {activities.map((activity, index) => (
        <li key={index}>{activity}</li>
        ))}
      </ul>
      <hr />
      <MemberCard
        name='John Price'
        course='Software Engineering'
        status='Active'
        email='membermail@here.com'
        phone='0912 345 6789'
      />
      <ul>
        {activities.map((activity, index) => (
        <li key={index}>{activity}</li>
        ))}
      </ul>
    </>
  )
}

export default App
